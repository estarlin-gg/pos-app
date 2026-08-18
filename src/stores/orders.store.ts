import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { Timestamp } from "firebase/firestore";
import { useAuthStore } from "./auth.store";
import { invoiceService } from "../services/invoice.service";
import { notify } from "../utils/notify";
import { queryClient, isNetworkError } from "../query/queryClient";
import { queryKeys } from "../query/keys";
import type { Invoice, InvoiceItem, Order, Product } from "../schemas";

const reviveInvoice = (invoice: Invoice): Invoice => ({
  ...invoice,
  createdAt:
    invoice.createdAt instanceof Timestamp
      ? invoice.createdAt
      : new Timestamp(
          (invoice.createdAt as unknown as { seconds: number }).seconds,
          (invoice.createdAt as unknown as { nanoseconds: number }).nanoseconds
        ),
});

interface OrdersState {
  orders: Order[];
  customer: string;
  invoices: Invoice[];
  fetchInvoices: () => Promise<void>;
  syncPendingInvoices: () => Promise<void>;
  addOrder: (product: Product, quantity: number) => void;
  deleteOrderItem: (id: string) => void;
  setCustomer: (customer: string) => void;
  submitInvoice: (
    invoiceId: string,
    items: InvoiceItem[],
    totalPay: number,
    subtotal: number,
    tax: number
  ) => void;
  clearOrders: () => void;
  reset: () => void;
}

export const useOrdersStore = create<OrdersState>()(
  persist(
    (set, get) => ({
      orders: [],
      customer: "unknown",
      invoices: [],

      fetchInvoices: async () => {
        const uid = useAuthStore.getState().user?.uid;
        if (!uid) return;

        if (!navigator.onLine) {
          console.warn("Offline — serving locally cached invoices");
          return;
        }

        try {
          const invoices = await queryClient.fetchQuery({
            queryKey: queryKeys.invoices.byUid(uid),
            queryFn: () => invoiceService.getByUid(uid),
          });
          const syncedIds = new Set(invoices.map((i) => i.id));
          const localPending = get()
            .invoices.filter((i) => !syncedIds.has(i.id))
            .map((i) => ({ ...i, synced: true }));
          set({ invoices: [...invoices, ...localPending] });
        } catch (error) {
          if (isNetworkError(error)) {
            console.warn("Offline — keeping locally cached invoices");
          } else {
            console.error(error);
          }
        }
      },

      syncPendingInvoices: async () => {
        const uid = useAuthStore.getState().user?.uid;
        if (!uid || !navigator.onLine) return;

        const pending = get().invoices.filter((i) => !i.synced);
        if (pending.length === 0) return;

        try {
          await Promise.all(
            pending.map((inv) =>
              invoiceService.create({
                id: inv.id,
                uid,
                customer: inv.customer,
                totalPay: inv.totalPay,
                pdfUrl: "",
                subtotal: inv.subtotal,
                tax: inv.tax,
                items: inv.items,
              })
            )
          );

          const syncedIds = new Set(pending.map((i) => i.id));
          set({
            invoices: get().invoices.map((i) =>
              syncedIds.has(i.id) ? { ...i, synced: true } : i
            ),
          });
        } catch (error) {
          console.error("Error syncing invoices:", error);
        }
      },

      addOrder: (product, quantity) => {
        const { orders } = get();
        const existingOrder = orders.find((order) => order.id === product.id);

        if (existingOrder) {
          const updatedOrders = orders
            .map((order) =>
              order.id === product.id ? { ...order, quantity } : order
            )
            .filter((order) => order.quantity > 0);
          set({ orders: updatedOrders });
        } else {
          const newOrder: Order = { ...product, quantity };
          set({ orders: [...orders, newOrder] });
        }
      },

      deleteOrderItem: (id) => {
        set({ orders: get().orders.filter((o) => o.id !== id) });
      },

      setCustomer: (customer) => set({ customer }),

      submitInvoice: (invoiceId, items, totalPay, subtotal, tax) => {
        const uid = useAuthStore.getState().user?.uid;
        if (!uid) return;

        const { customer } = get();

        const invoice: Invoice = {
          id: invoiceId,
          createdAt: Timestamp.now(),
          customer,
          totalPay,
          uid,
          subtotal,
          tax,
          items,
          pdfUrl: "",
          synced: false,
        };

        set({ invoices: [...get().invoices, invoice] });
        get().clearOrders();
        notify.success(
          "Payment successful",
          "The invoice was generated correctly."
        );
      },

      clearOrders: () => set({ orders: [], customer: "unknown" }),

      reset: () => set({ orders: [], customer: "unknown", invoices: [] }),
    }),
    {
      name: "mima-orders",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        orders: state.orders,
        customer: state.customer,
        invoices: state.invoices,
      }),
      merge: (persisted, current) => {
        const p = (persisted ?? {}) as Partial<OrdersState>;
        return {
          ...current,
          ...p,
          invoices: (p.invoices ?? []).map(reviveInvoice),
        };
      },
    }
  )
);
