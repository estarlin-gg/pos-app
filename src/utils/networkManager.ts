import { useOrdersStore } from "../stores/orders.store";
import { useProductsStore } from "../stores/products.store";
import { useAuthStore } from "../stores/auth.store";

let offlineBannerDismissed = false;

export const networkManager = {
  get isOfflineBannerDismissed() {
    return offlineBannerDismissed;
  },

  dismissOfflineBanner: () => {
    offlineBannerDismissed = true;
  },

  init() {
    window.addEventListener("online", () => {
      offlineBannerDismissed = false;
      const uid = useAuthStore.getState().user?.uid;
      if (uid) {
        useProductsStore.getState().fetchAll();
        useOrdersStore.getState().fetchInvoices();
      }
    });

    window.addEventListener("offline", () => {
      offlineBannerDismissed = false;
    });
  },
};
