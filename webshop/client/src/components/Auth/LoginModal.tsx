import {
  useEffect,
  type CSSProperties,
  type MouseEvent as ReactMouseEvent,
} from "react";

import { LoginForm, type LoginData } from "./Login";
import "./LoginModal.css";

type LoginModalProps = {
  onSubmit: (data: LoginData) => void;
  onClose: () => void;
  error?: string;
};

export function LoginModal({ onSubmit, onClose, error }: LoginModalProps) {
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }

    document.addEventListener("keydown", handleKeyDown);

    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  function handleClickOutsideModal(e: ReactMouseEvent<HTMLDivElement>) {
    if (e.target === e.currentTarget) onClose();
  }

  const backdropStyle: CSSProperties = {
    position: "fixed",
    inset: 0,
    background: "rgba(0, 0, 0, 0.5)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  };

  const modalStyle: CSSProperties = {
    background: "white",
    padding: "1.5rem",
    borderRadius: "0.5rem",
    minWidth: "20rem",
  };

  return (
    <div
      data-cy="login-backdrop"
      onClick={handleClickOutsideModal}
      style={backdropStyle}
    >
      <div
        data-cy="login-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="login-title"
        style={modalStyle}
      >
        <h2 className="modal-title" id="login-title">
          Admin login
        </h2>

        {error && (
          <p data-cy="login-error" role="alert">
            {error}
          </p>
        )}

        <LoginForm onSubmit={onSubmit} />

        <button
          type="button"
          data-cy="login-close"
          aria-label="Close"
          onClick={onClose}
        >
          <kbd>Close</kbd>
        </button>
      </div>
    </div>
  );
}
