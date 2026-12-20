import "./feedbackBanner.scss";

export default function FeedbackBanner({ message, type = "error", onClose }) {
  if (!message) return null;

  const variantClass = type === "success" ? "is_success" : "is_error";
  const iconClass = type === "success" ? "bi-check-circle" : "bi-exclamation-triangle";

  return (
    <div className={`feedback_banner ${variantClass}`} role="alert">
      <div className="message_area">
        <i className={`bi ${iconClass}`}></i>
        <span>{message}</span>
      </div>
      {onClose && (
        <button type="button" onClick={onClose} aria-label="Fechar aviso">
          <i className="bi bi-x-lg"></i>
        </button>
      )}
    </div>
  );
}
