import { useState, type MouseEvent } from "react";
import { Link, useNavigate } from "react-router";
import { supabase } from "../services/supabase";
import { isAuthApiError } from "@supabase/supabase-js";
import { LoginModal } from "./Auth/LoginModal";
import type { LoginData } from "./Auth/Login";

const GENERIC_ERROR = "Something went wrong. Please try again.";

export function Header() {
  const [isAdminModalOpen, setIsAdminModalOpen] = useState(false);
  const [loginError, setLoginError] = useState<string>();
  const navigate = useNavigate();

  async function handleIsAdminLoggedIn(e: MouseEvent<HTMLAnchorElement>) {
    e.preventDefault();

    const { data } = await supabase.auth.getSession();

    if (data.session) {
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
      <nav>
        <Link to="/">Shop</Link>
        <Link data-cy="admin-link" to="/admin" onClick={handleIsAdminLoggedIn}>
          Admin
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
