import { useState, type MouseEvent } from "react";
import { Link, useNavigate } from "react-router";
import { supabase } from "../services/supabase";
import { LoginModal } from "./Auth/LoginModal";
import type { LoginData } from "./Auth/Login";

export function Header() {
  const [isAdminModalOpen, setIsAdminModalOpen] = useState(false);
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

  function handleLogin(_data: LoginData) {}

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
          onClose={() => setIsAdminModalOpen(false)}
        />
      )}
    </>
  );
}
