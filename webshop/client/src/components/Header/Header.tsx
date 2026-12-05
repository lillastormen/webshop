import { useState, useEffect, type MouseEvent } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { LoginModal } from "../Auth/LoginModal";
import type { LoginData } from "../Auth/Login";
import { AppBar, Button, Container, Toolbar } from "@mui/material";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import {
  checkLoggedIn,
  InvalidCredentialsError,
  login,
  logout,
} from "../../services/authService";

const GENERIC_ERROR = "Something went wrong. Please try again.";

export function Header() {
  const [isAdminModalOpen, setIsAdminModalOpen] = useState(false);
  const [loginError, setLoginError] = useState<string>();
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const navigate = useNavigate();

  const location = useLocation();

  useEffect(() => {
    checkLoggedIn().then(setIsLoggedIn);
  }, []);

  const isOnAdminPage = location.pathname.startsWith("/admin");

  const adminLinkStatusText = !isLoggedIn
    ? "Admin(Not logged in)"
    : isOnAdminPage
      ? "Admin(Log out)"
      : "Admin(Logged in)";

  async function handleIsAdminLoggedIn(e: MouseEvent<HTMLAnchorElement>) {
    e.preventDefault();

    const hasSession = await checkLoggedIn();

    if (hasSession && isOnAdminPage) {
      await logout();
      setIsLoggedIn(false);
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
      await login(email, password);

      setIsLoggedIn(true);
      setIsAdminModalOpen(false);
      navigate("/admin");
    } catch (error) {
      setLoginError(
        error instanceof InvalidCredentialsError
          ? error.message
          : GENERIC_ERROR,
      );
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
