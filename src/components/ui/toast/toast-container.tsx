import { useState, forwardRef, useImperativeHandle } from "react";
import Toast from "./toast";
import "./Toast.css";

interface ToastItem {
  id: number;
  type: "success" | "error";
  message: string;
}

const ToastContainer = forwardRef((_, ref) => {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  // Expose showToast function via ref
  useImperativeHandle(ref, () => ({
    showToast: (message: string, type: "success" | "error") => {
      const id = Date.now();
      setToasts((prev) => [...prev, { id, message, type }]);

      // Auto-remove after 4 seconds
      setTimeout(() => removeToast(id), 4000);
    },
  }));

  const removeToast = (id: number) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  };

  return (
    <div className="toast-container">
      {toasts.map((toast) => (
        <Toast
          key={toast.id}
          id={toast.id}
          type={toast.type}
          message={toast.message}
          onClose={removeToast}
        />
      ))}
    </div>
  );
});

export default ToastContainer;
