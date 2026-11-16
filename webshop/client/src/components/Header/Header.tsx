import { useState, useEffect, type MouseEvent } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { supabase } from "../../services/supabase";
import { isAuthApiError } from "@supabase/supabase-js";
import { LoginModal } from "../Auth/LoginModal";
import type { LoginData } from "../Auth/Login";
import "./Header.css";

const GENERIC_ERROR = "Something went wrong. Please try again.";

export function Header() {
  const [isAdminModalOpen, setIsAdminModalOpen] = useState(false);
  const [loginError, setLoginError] = useState<string>();
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const navigate = useNavigate();

  const location = useLocation();

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setIsLoggedIn(data.session !== null);
    });

    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      setIsLoggedIn(session !== null);
    });

    return () => data.subscription.unsubscribe();
  }, []);

  const isOnAdminPage = location.pathname === "/admin";

  const adminLinkStatusText = !isLoggedIn
    ? "Admin(Not logged in)"
    : isOnAdminPage
      ? "Admin(Log out)"
      : "Admin(Logged in)";

  async function handleIsAdminLoggedIn(e: MouseEvent<HTMLAnchorElement>) {
    e.preventDefault();

    const { data } = await supabase.auth.getSession();

    const hasSession = data.session !== null;

    if (hasSession && isOnAdminPage) {
      await supabase.auth.signOut();
      navigate("/");
      return;
    }

    if (hasSession) {
      navigate("/admin");
    } else {
      setIsAdminModalOpen(true);
    }
  }

  async function handleLogin({ email, password }: LoginData) {
    setLoginError(undefined);

    try {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        const isWrongCredentials =
          isAuthApiError(error) && error.status === 400;

        setLoginError(isWrongCredentials ? error.message : GENERIC_ERROR);
        return;
      }

      setIsAdminModalOpen(false);
      navigate("/admin");
    } catch {
      setLoginError(GENERIC_ERROR);
    }
  }

  function handleCloseModal() {
    setIsAdminModalOpen(false);
    setLoginError(undefined);
  }

  return (
    <>
      <nav className="header-nav">
        <Link data-cy="shop-link" to="/">Shop</Link>
        <Link data-cy="cart-link" to="/cart">Cart</Link>
        <Link data-cy="admin-link" to="/admin" onClick={handleIsAdminLoggedIn}>
          {adminLinkStatusText}
        </Link>
      
      </nav>

      {isAdminModalOpen && (
        <LoginModal
          data-cy="login-modal"
          onSubmit={handleLogin}
          onClose={handleCloseModal}
          error={loginError}
        />
      )}
    </>
  );
}
