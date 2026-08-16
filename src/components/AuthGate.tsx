import { ReactNode, useEffect, useRef, useState } from "react";
import Loading from "./Loading";
import { useAuthStore } from "../stores/auth.store";
import { useUIStore } from "../stores/ui.store";
import { useOrdersStore } from "../stores/orders.store";
import { useProductsStore } from "../stores/products.store";
import { queryClient } from "../query/queryClient";
import { networkManager } from "../utils/networkManager";

const AUTH_TIMEOUT_MS = 8000;

interface AuthGateProps {
  children: ReactNode;
}

export const AuthGate = ({ children }: AuthGateProps) => {
  const loading = useUIStore((s) => s.loading);
  const user = useAuthStore((s) => s.user);
  const init = useAuthStore((s) => s.init);
  const uid = user?.uid;
  const [authTimedOut, setAuthTimedOut] = useState(false);
  const hadUser = useRef(false);

  useEffect(() => {
    const unsub = init();
    const timer = setTimeout(() => {
      if (useAuthStore.getState().user === null) {
        setAuthTimedOut(true);
        useUIStore.getState().setLoading(false);
      }
    }, AUTH_TIMEOUT_MS);
    return () => {
      unsub();
      clearTimeout(timer);
    };
  }, [init]);

  useEffect(() => {
    if (!loading && !user && !authTimedOut) return;
    if (!uid) return;

    useProductsStore.getState().fetchAll();
    useOrdersStore.getState().fetchInvoices();
  }, [uid, loading, user, authTimedOut]);

  useEffect(() => {
    networkManager.init();
  }, []);

  useEffect(() => {
    if (user) {
      hadUser.current = true;
      return;
    }
    if (hadUser.current) {
      hadUser.current = false;
      queryClient.clear();
      useProductsStore.getState().reset();
      useOrdersStore.getState().reset();
    }
  }, [user]);

  if (loading && !authTimedOut) return <Loading />;

  return <>{children}</>;
};
