import { useEffect, useState, type ReactNode } from "react";
import { Navigate } from "react-router";
import { supabase } from "../services/supabase";

type ProtectedAdminRouteProps = {
  children: ReactNode;
};

type AuthStatus = "checking" | "authenticated" | "unauthenticated";

export function ProtectedAdminRoute({ children }: ProtectedAdminRouteProps) {
  const [status, setStatus] = useState<AuthStatus>("checking");

  useEffect(() => {
    let isMounted = true;

    supabase.auth.getSession().then(({ data }) => {
      if (isMounted) {
        setStatus(data.session ? "authenticated" : "unauthenticated");
      }
    });

    return () => {
      isMounted = false;
    };
  }, []);

  if (status === "checking") return null;

  if (status === "unauthenticated") return <Navigate to="/" replace />;

  return <>{children}</>;
}
