import React from "react";
import "./toast.scss";

interface ToastProps {
  id: number;
  type: "success" | "error";
  message: string;
  onClose: (id: number) => void;
}

const Toast: React.FC<ToastProps> = ({ id, type, message, onClose }) => {
  return (
    <div className={`toast ${type}`}>
      {/* Icon (optional) */}
      {type === "success" && (
        <span className="toast-icon">
          <svg
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
            height="20"
            width="20"
          >
            <path d="M5 13l4 4L19 7" />
          </svg>
        </span>
      )}
      {type === "error" && (
        <span className="toast-icon">
          <svg
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
            height="20"
            width="20"
          >
            <path d="M12 9v2m0 4h.01m-6.93 2h13.86c.9 0 1.34-1.08.71-1.71l-6.93-6.93a1 1 0 00-1.41 0l-6.93 6.93c-.63.63-.19 1.71.7 1.71z" />
          </svg>
        </span>
      )}

      <span className="toast-message">{message}</span>

      {/* Close Button */}
      <button className="toast-close" onClick={() => onClose(id)}>
        ×
      </button>
    </div>
  );
};

export default Toast;
