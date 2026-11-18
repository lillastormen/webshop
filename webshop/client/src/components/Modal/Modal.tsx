import {
  useEffect,
  type ReactNode,
  type MouseEvent as ReactMouseEvent,
} from "react";
import "./Modal.css";

type ModalProps = {
  title: string;
  testId: string;
  onClose: () => void;
  children: ReactNode;
};

export function Modal({ title, testId, onClose, children }: ModalProps) {
  const titleId = `${testId}-title`;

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

  return (
    <div
      data-cy={`${testId}-backdrop`}
      onClick={handleClickOutsideModal}
      className="modal-backdrop"
    >
      <div
        data-cy={`${testId}-modal`}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="modal"
      >
        <h2 id={titleId} className="h2">
          {title}
        </h2>

        {children}

        <button
          type="button"
          data-cy={`${testId}-close`}
          aria-label="Close"
          onClick={onClose}
        >
          <kbd>Close</kbd>
        </button>
      </div>
    </div>
  );
}
