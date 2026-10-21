import { useEffect } from "react";
import "./InfoTooltip.css";

type InfoTooltipProps = {
  isOpen: boolean;
  isSuccess: boolean;
  onClose: () => void;
};

export default function InfoTooltip({
  isOpen,
  isSuccess,
  onClose,
}: InfoTooltipProps) {
  useEffect(() => {
    if (!isOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="info-tooltip"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        aria-labelledby="info-tooltip-message"
        aria-modal="true"
        className="info-tooltip__dialog"
        role="dialog"
      >
        <button
          aria-label="Cerrar ventana"
          className="info-tooltip__close"
          onClick={onClose}
          type="button"
        />
        <div
          aria-hidden="true"
          className={`info-tooltip__icon ${
            isSuccess ? "info-tooltip__icon_success" : "info-tooltip__icon_error"
          }`}
        >
          {isSuccess ? (
            <svg viewBox="0 0 48 48" fill="none">
              <path d="m10 24 9 9L38 14" />
            </svg>
          ) : (
            <svg viewBox="0 0 48 48" fill="none">
              <path d="m13 13 22 22M35 13 13 35" />
            </svg>
          )}
        </div>
        <p className="info-tooltip__message" id="info-tooltip-message">
          {isSuccess
            ? "¡Correcto! Ya estás registrado."
            : "Uy, algo salió mal. Por favor, inténtalo de nuevo."}
        </p>
      </section>
    </div>
  );
}
