import { Navigate, Outlet, useLocation } from "react-router-dom";

import { useAppStore } from "@src/stores/useAppStores";

export function RequireAuth() {
  const token = useAppStore((s) => s.token);
  const location = useLocation();

  if (!token) {
    const from = location.pathname + location.search;
    return <Navigate to="/auth/login" replace state={{ from }} />;
  }

  return <Outlet />;
}
