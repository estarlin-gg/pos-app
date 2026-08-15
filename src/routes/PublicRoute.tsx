import { Navigate } from "react-router-dom";
import { useAuthStore } from "../stores/auth.store";
import { ReactNode } from "react";

export const PublicRoute = ({ children }: { children: ReactNode }) => {
  const user = useAuthStore((s) => s.user);

  if (user) {
    return <Navigate to="/dashboard" />;
  }

  return children;
};
