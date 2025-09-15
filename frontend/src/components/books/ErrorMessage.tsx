import "../../styles/ErrorMessage.css"

interface ErrorMessageProps {
  message: string | null;
}

function ErrorMessage({ message }: ErrorMessageProps) {
  if (!message) return null;

  return (
    <div
      className="error-message"
      style={{
        background: "#fef2f2",
        border: "1px solid #fecaca",
        color: "#dc2626",
        padding: "1rem",
        borderRadius: "8px",
        marginBottom: "1rem",
      }}
    >
      ❌ {message}
    </div>
  );
}

export default ErrorMessage;
