import React from "react";
import "./notification-modal.scss";
import { Button } from "@/components/ui/button/button";
import { CloseSvg } from "@/assets/icons/close-svg";
import { AlertSvg } from "@/assets/icons/alert-svg";
import Modal from "@/components/ui/modal-wrapper/modal-wrapper";
import { DottedPatternSvg } from "@/assets/icons/dotted-pattern-svg";
import { getClassNames } from "@/helpers/get-class-names";
import { CircularPatternSvg } from "@/assets/icons/circular-pattern-svg";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  children: React.ReactNode;
  onConfirm: () => void;
  onCancel: () => void;
  submitButtonText?: string;
  cancelButtonText?: string;
  hasCheckBox?: boolean;
  footerType?: "confirmationNotif" | "confirmationError" | "fullNotif";
  icon?: React.ReactNode;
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
  hasCheckBox = true,
  footerType = "confirmationNotif",
  icon = <AlertSvg fill="#FEF0C7" />,
}) => {
  console.log("🚀 ~ footerType:", footerType);
  if (!isOpen) return null;
  const footerSection = () => {
    return (
      <>
        {hasCheckBox && (
          <label>
            <input type="checkbox" /> Bir daha gösterme
          </label>
        )}
        <div
          className={getClassNames("notification-modal__footer-buttons", [
            [footerType != "confirmationNotif" && !hasCheckBox, "full-width"],
          ])}
        >
          {footerType == "confirmationNotif" && (
            <>
              <Button variant="secondary" onClick={onCancel}>
                {cancelButtonText}
              </Button>
              <Button variant="primary" onClick={onConfirm}>
                {submitButtonText}
              </Button>
            </>
          )}
          {footerType == "confirmationError" && (
            <>
              <Button variant="secondary" onClick={onClose}>
                {cancelButtonText}
              </Button>
              <Button variant="danger" onClick={onConfirm}>
                {submitButtonText}
              </Button>
            </>
          )}
          {footerType == "fullNotif" && (
            <Button variant="secondary" onClick={onClose}>
              {cancelButtonText}
            </Button>
          )}
        </div>
      </>
    );
  };
  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <div className="notification-modal">
        <div className="notification-modal__header">
          <div className="notification-modal__header-pattern">
            {footerType == 'confirmationNotif' ? (
              <DottedPatternSvg width="160" height="160" />
            ) : (
              <CircularPatternSvg width="160" height="160" />
            )}
          </div>
          <div
            className={getClassNames("notification-modal__header-icon", [
              [footerType != "confirmationNotif", "danger"],
            ])}
          >
            {icon}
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
        <div
          className={getClassNames("notification-modal__footer", [
            [footerType != "confirmationNotif", "full"],
          ])}
        >
          {footerSection()}
        </div>
      </div>
    </Modal>
  );
};
