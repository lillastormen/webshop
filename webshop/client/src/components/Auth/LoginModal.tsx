import { Modal } from "../Modal/Modal";
import { LoginForm, type LoginData } from "./Login";

type LoginModalProps = {
  onSubmit: (data: LoginData) => void;
  onClose: () => void;
  error?: string;
};

export function LoginModal({ onSubmit, onClose, error }: LoginModalProps) {
  return (
    <Modal title="Admin Login" testId="login" onClose={onClose}>
      {error && (
        <p data-cy="login-error" role="alert">
          {error}
        </p>
      )}

      <LoginForm onSubmit={onSubmit} />
    </Modal>
  );
}
