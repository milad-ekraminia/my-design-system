import React from "react";
import ReactDOM from "react-dom";
import "./drawer.scss";
import { Button } from "@/components/ui/button/button";
import { getClassNames } from "@/helpers/get-class-names";

interface DrawerProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  title?: string;
  hasFooter?: boolean;
  size?: "full" | "lg" | "md";
  onSubmit?: () => void;
}

const Drawer: React.FC<DrawerProps> = ({
  isOpen,
  onClose,
  children,
  title,
  hasFooter = true,
  size = "md",
  onSubmit = () => {},
}) => {
  // if (!isOpen) return null;

  return ReactDOM.createPortal(
    <>
      <div
        className={getClassNames("sideBar-modal-overlay", [
          [isOpen, "expanded"],
          [isOpen && size == "full", "expanded-full"],
          [isOpen && size == "lg", "expanded-lg"],
        ])}
      >
        <div className="sideBar-modal-content">
          {title ? (
            <div className="sideBar-modal-content-header">
              <span className="sideBar-modal-content-header__title">
                {title}
              </span>
            </div>
          ) : null}
          <div className="sideBar-modal-content-body">{children}</div>
          {hasFooter ? (
            <div className="sideBar-modal-content-footer">
              <Button variant="secondary" onClick={onClose}>
                İptal Et
              </Button>
              <Button variant="primary" onClick={onSubmit}>
                Kaydet
              </Button>
            </div>
          ) : null}
        </div>
      </div>
      {isOpen && (
        <button onClick={onClose} className="drawer-outside-click"></button>
      )}
    </>,
    document.body
  );
};

export default Drawer;
