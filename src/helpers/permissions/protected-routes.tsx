import { ReactNode } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { routePermissions } from "./routes/route-permissions";
import { Loader } from "@/components/ui/loader/loader";
import { usePermissions } from "@/hooks/permissions/use-permissions";

interface ProtectedProps {
  children: ReactNode;
}

export const ProtectedRoute = ({ children }: ProtectedProps) => {
  const location = useLocation();
  const { hasPermission, isLoading } = usePermissions();

  const required = routePermissions.get(location.pathname);

  // Public routes -> no permission required
  if (!required) return <>{children}</>;

  // Optionally show loader during permissions fetch
  if (isLoading) return <Loader />;

  // Allow
  if (hasPermission(required)) return <>{children}</>;

  // Deny
  return <Navigate to="/unauthorized" replace />;
};
