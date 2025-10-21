import React, { useEffect, useState } from "react";
import ReactDOM from "react-dom";
import "./drawer.scss";
import { Button } from "@/components/ui/button/button";
import { getClassNames } from "@/helpers/get-class-names";
import { CloseSvg } from "@/assets/icons/close-svg";

interface DrawerProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  title?: string;
  hasFooter?: boolean;
  hasHeader?: boolean;
  size?: "full" | "lg" | "md";
  onSubmit?: () => void;
  closeBtnText?: string;
  submitBtnText?: string;
  disableSubmitButton?: boolean;
}

const ANIMATION_DURATION = 400;

const Drawer: React.FC<DrawerProps> = ({
  isOpen,
  onClose,
  children,
  title,
  hasFooter = true,
  size = "md",
  closeBtnText = "İptal Et",
  submitBtnText = "Kaydet",
  hasHeader = true,
  onSubmit = () => {},
  disableSubmitButton = false,
}) => {
  const [render, setRender] = useState(isOpen);
  const [closing, setClosing] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setRender(true);
      setClosing(false);
    } else if (render) {
      setClosing(true);
      const timer = setTimeout(() => {
        setRender(false);
      }, ANIMATION_DURATION);
      return () => clearTimeout(timer);
    }
  }, [isOpen, render]);

  if (!render) return null;

  return ReactDOM.createPortal(
    <>
      {children && (
        <div
          className={getClassNames("sideBar-modal-overlay", [
            [!closing && isOpen, "expanded"],
            [!closing && isOpen && size === "full", "expanded-full"],
            [!closing && isOpen && size === "lg", "expanded-lg"],
            [closing, "closing"],
          ])}
        >
          <div
            className={getClassNames("sideBar-modal-content", [
              [!hasHeader, "headerless"],
            ])}
          >
            {!hasHeader && (
              <button
                className="sideBar-modal-content__close-btn"
                onClick={onClose}
              >
                <CloseSvg />
              </button>
            )}
            {title && hasHeader && (
              <div className="sideBar-modal-content__header">
                <span className="sideBar-modal-content-header__title">
                  {title}
                </span>
                <button
                  className="sideBar-modal-content__header-close-btn"
                  onClick={onClose}
                >
                  <CloseSvg />
                </button>
              </div>
            )}
            <div className="sideBar-modal-content__body">{children}</div>
            {hasFooter && (
              <div className="sideBar-modal-content__footer">
                <Button variant="secondary" onClick={onClose}>
                  {closeBtnText}
                </Button>
                <Button variant="primary" onClick={onSubmit} disabled={disableSubmitButton}>
                  {submitBtnText}
                </Button>
              </div>
            )}
          </div>
        </div>
      )}
      {render && <button onClick={onClose} className="drawer-outside-click" />}
    </>,
    document.body
  );
};

export default Drawer;
