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

  if (!required) return <>{children}</>;

  if (isLoading)
    return (
      <div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100vw",
          height: "100vh",
          backgroundColor: "var(--bg-primary)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Loader />
      </div>
    );

  // Allow
  if (hasPermission(required)) return <>{children}</>;

  // Deny
  return <Navigate to="/unauthorized" replace />;
};
