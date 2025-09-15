import { ReactNode, useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import Cookies from "js-cookie";

interface ProtectedRouteProps {
  children: ReactNode;
  role: string;
}

export const ProtectedRoute = ({ children, role }: ProtectedRouteProps) => {
  const { user, isLoading } = useAuth();
  const [cookieUser, setCookieUser] = useState<any>(null);
  const [cookieChecked, setCookieChecked] = useState(false);

  useEffect(() => {
    const raw = Cookies.get("cityclean_user");
    if (raw) {
      try {
        const parsed = JSON.parse(raw);
        setCookieUser(parsed);
      } catch (err) {
        console.error("Invalid cookie format:", err);
        Cookies.remove("cityclean_user");
      }
    }
    setCookieChecked(true);
  }, []);

  if (isLoading || !cookieChecked) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  if (!cookieUser || !Cookies.get("cityclean_token")) {
    console.log("No user found, redirecting to signin");
    return <Navigate to="/signin" replace />;
  }

  if (cookieUser.role !== role) {
    console.log("Role mismatch, redirecting to role-specific page");
    return <Navigate to='/' replace />;
  }

  return <>{children}</>;
};