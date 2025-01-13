import React from "react";
import "./notification-modal.scss";
import { Button } from "@/components/ui/button/button";
import { CloseSvg } from "@/assets/icons/close-svg";
import { AlertSvg } from "@/assets/icons/alert-svg";
import Modal from "@/components/ui/modal-wrapper/modal-wrapper";
import { DottedPatternSvg } from "@/assets/icons/dotted-pattern-svg";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  description: string;
  children: React.ReactNode;
  onConfirm: () => void;
  onCancel: () => void;
  submitButtonText?: string;
  cancelButtonText?: string;
}

export const NotificationModal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  title,
  description,
  children,
  onConfirm,
  onCancel,
  submitButtonText = "Confirm",
  cancelButtonText = "Cancel",
}) => {
  if (!isOpen) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <div className="notification-modal">
        <div className="notification-modal__header">
          <div className="notification-modal__header-pattern">
            <DottedPatternSvg />
          </div>
          <div className="notification-modal__header-icon">
            <AlertSvg fill="#FEF0C7" />
          </div>
          <div className="notification-modal__header-content">
            <h2
              id="modal-title"
              className="notification-modal__header-content-title"
            >
              {title}
            </h2>
            <span
              id="modal-description"
              className="notification-modal__header-content-description"
            >
              {description}
            </span>
          </div>
          <button
            className="notification-modal__header-close"
            onClick={onClose}
            aria-label="Close"
          >
            <CloseSvg width="24px" height="24px" stroke="#98A2B3" />
          </button>
        </div>
        <div className="notification-modal__body">{children}</div>
        <div className="notification-modal__footer">
          <label>
            <input type="checkbox" /> Bir daha gösterme
          </label>
          <div className="notification-modal__footer-buttons">
            <Button variant="secondary" onClick={onCancel}>
              {cancelButtonText}
            </Button>
            <Button variant="primary" onClick={onConfirm}>
              {submitButtonText}
            </Button>
          </div>
        </div>
      </div>
    </Modal>
  );
};
