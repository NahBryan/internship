import { ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";

interface ProtectedRouteProps {
  children: ReactNode;
  role: string;
}

export const ProtectedRoute =({ children, role }: ProtectedRouteProps) => {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }
  if (user?.role !== role) return <Navigate to="/" replace />;

  if (!localStorage.getItem('cityclean_user') && !localStorage.getItem('cityclean_token')) {
    console.log("No user found, redirecting to signin");
    return <Navigate to="/signin" replace />;
  }

  return <>{children}</>;
};