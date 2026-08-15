import { ReactNode, useEffect } from "react";
import Loading from "./Loading";
import { useAuthStore } from "../stores/auth.store";
import { useUIStore } from "../stores/ui.store";
import { useOrdersStore } from "../stores/orders.store";
import { useProductsStore } from "../stores/products.store";
import { queryClient } from "../query/queryClient";

interface AuthGateProps {
  children: ReactNode;
}

export const AuthGate = ({ children }: AuthGateProps) => {
  const loading = useUIStore((s) => s.loading);
  const user = useAuthStore((s) => s.user);
  const init = useAuthStore((s) => s.init);
  const uid = user?.uid;

  useEffect(() => init(), [init]);

  useEffect(() => {
    if (uid) {
      useProductsStore.getState().fetchAll();
      useOrdersStore.getState().fetchInvoices();
    } else {
      queryClient.clear();
      useProductsStore.getState().reset();
      useOrdersStore.getState().reset();
    }
  }, [uid]);

  if (loading) return <Loading />;

  return <>{children}</>;
};
