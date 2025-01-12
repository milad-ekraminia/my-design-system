import React from "react";
import ReactDOM from "react-dom";
import "./drawer.scss"; // Global or modular SCSS
import { Button } from "../button/Button";

interface DrawerProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  title?: string;
}

const Drawer: React.FC<DrawerProps> = ({
  isOpen,
  onClose,
  children,
  title,
}) => {
  if (!isOpen) return null;

  return ReactDOM.createPortal(
    <div className="sideBar-modal-overlay" onClick={onClose}>
      <div
        className="sideBar-modal-content"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="">
          <div className="sideBar-modal-content-header">
            <span className="sideBar-modal-content-header__title">{title}</span>
          </div>
          <div className="sideBar-modal-content-body">{children}</div>
        </div>
        <div className="sideBar-modal-content-footer">
          <Button variant="secondary" onClick={() => {}}>
            İptal Et
          </Button>
          <Button variant="primary" onClick={() => {}}>
            Kaydet
          </Button>
        </div>
      </div>
    </div>,
    document.body
  );
};

export default Drawer;
