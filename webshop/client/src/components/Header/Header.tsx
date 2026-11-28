import { useState, useEffect, type MouseEvent } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { supabase } from "../../services/supabase";
import { isAuthApiError } from "@supabase/supabase-js";
import { LoginModal } from "../Auth/LoginModal";
import type { LoginData } from "../Auth/Login";
import { AppBar, Button, Container, Toolbar } from "@mui/material";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";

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

<<<<<<< HEAD
  const isOnAdminPage = location.pathname.startsWith("/admin");
=======
  const isOnAdminPage =
    location.pathname === "/admin" || location.pathname.startsWith("/admin");
>>>>>>> e9bef34bf67883d18c8785690f724bb3c28a2a2e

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
      <AppBar
        position="static"
        color="inherit"
        elevation={0}
        sx={{
          bgcolor: "background.paper",
          borderBottom: 1,
          borderColor: "divider",
        }}
      >
        <Container maxWidth="xl">
          <Toolbar
            component="nav"
            aria-label="main-navigation"
            disableGutters
            sx={{ gap: 1, flexWrap: "wrap", py: 1 }}
          >
            <Button
              component={Link}
              to="/"
              data-cy="shop-link"
              color="inherit"
              sx={{ mr: "auto", fontSize: "1rem", fontWeight: 600 }}
            >
              SHOP
            </Button>

            <Button
              component={Link}
              to="/cart"
              data-cy="cart-link"
              variant="text"
              aria-label="Cart"
            >
              <ShoppingCartIcon />
            </Button>

            <Button
              component={Link}
              to="/admin"
              data-cy="admin-link"
              color="inherit"
              onClick={handleIsAdminLoggedIn}
            >
              <AccountCircleIcon />
              {adminLinkStatusText}
            </Button>
          </Toolbar>
        </Container>
      </AppBar>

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
