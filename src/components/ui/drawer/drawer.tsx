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
  isFull?: boolean;
  onSubmit?: () => void;
}

const Drawer: React.FC<DrawerProps> = ({
  isOpen,
  onClose,
  children,
  title,
  hasFooter = true,
  isFull = false,
  onSubmit = () => {},
}) => {
  // if (!isOpen) return null;

  return ReactDOM.createPortal(
    <>
      <div
        className={getClassNames("sideBar-modal-overlay", [
          [isOpen, "expanded"],
        ])}
      >
        <div
          className={getClassNames("sideBar-modal-content", [[isFull, "full"]])}
        >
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
