import React from "react";
import ReactDOM from "react-dom";
import "./modal-wrapper.scss";
import { CloseSvg } from "@/assets/icons/close-svg";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  modalSize?: "sm" | "md" | "lg" | "full";
  styles?: any;
}

const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  children,
  modalSize = "sm",
  styles,
}) => {
  if (!isOpen) return null;

  return ReactDOM.createPortal(
    <>
      <div
        className={`modal-content modal-content-${modalSize}`}
        style={styles}
      >
        <button className="modal-close" onClick={onClose}>
          <CloseSvg />
        </button>
        {children}
      </div>
      {isOpen && (
        <button onClick={onClose} className="modal-outside-click"></button>
      )}
    </>,
    document.body
  );
};

export default Modal;
