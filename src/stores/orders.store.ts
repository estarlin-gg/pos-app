import { create } from "zustand";
import { useAuthStore } from "./auth.store";
import { useUIStore } from "./ui.store";
import { invoiceService } from "../services/invoice.service";
import { storageService } from "../services/storage.service";
import { notify } from "../utils/notify";
import { queryClient, isNetworkError } from "../query/queryClient";
import { queryKeys } from "../query/keys";
import type { Invoice, Order, Product } from "../schemas";

const getErrorMessage = (error: unknown): string =>
  (error as Error)?.message || "Something went wrong. Please try again.";

interface OrdersState {
  orders: Order[];
  customer: string;
  invoices: Invoice[];
  fetchInvoices: () => Promise<void>;
  addOrder: (product: Product, quantity: number) => void;
  deleteOrderItem: (id: string) => void;
  setCustomer: (customer: string) => void;
  submitInvoice: (pdfBlob: Blob, invoiceId: string) => Promise<void>;
  clearOrders: () => void;
  reset: () => void;
}

export const useOrdersStore = create<OrdersState>((set, get) => ({
  orders: [],
  customer: "unknown",
  invoices: [],

  fetchInvoices: async () => {
    const uid = useAuthStore.getState().user?.uid;
    if (!uid) return;

    try {
      const invoices = await queryClient.fetchQuery({
        queryKey: queryKeys.invoices.byUid(uid),
        queryFn: () => invoiceService.getByUid(uid),
      });
      set({ invoices });
    } catch (error) {
      if (isNetworkError(error)) {
        console.warn("Offline — using cached invoices");
        const cached =
          queryClient.getQueryData<Invoice[]>(queryKeys.invoices.byUid(uid)) ?? [];
        set({ invoices: cached });
      } else {
        console.error(error);
      }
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

  submitInvoice: async (pdfBlob, invoiceId) => {
    const uid = useAuthStore.getState().user?.uid;
    if (!uid) return;

    const { orders, customer } = get();
    useUIStore.getState().setLoading(true);

    try {
      let pdfUrl = "";
      try {
        pdfUrl = await storageService.uploadFile(
          uid,
          "invoices",
          `${invoiceId}.pdf`,
          pdfBlob
        );
      } catch (storageError) {
        console.warn(
          "PDF upload failed (offline?), invoice will be saved without PDF URL:",
          storageError
        );
      }

      const totalPay = orders.reduce(
        (total, order) => total + order.price * order.quantity,
        0
      );
      const tax = totalPay * 0.1;
      const finalTotal = totalPay + tax;

      const invoice = await invoiceService.create({
        id: invoiceId,
        uid,
        customer,
        totalPay: finalTotal,
        pdfUrl,
      });

      set({ invoices: [...get().invoices, invoice] });
      queryClient.setQueryData<Invoice[]>(
        queryKeys.invoices.byUid(uid),
        (old) => (old ? [...old, invoice] : [invoice])
      );

      get().clearOrders();
      notify.success("Payment successful", "The invoice was generated correctly.");
    } catch (error) {
      console.error(error);
      notify.error("Unable to process payment", getErrorMessage(error));
    } finally {
      useUIStore.getState().setLoading(false);
    }
  },

  clearOrders: () => set({ orders: [], customer: "unknown" }),

  reset: () => set({ orders: [], customer: "unknown", invoices: [] }),
}));
