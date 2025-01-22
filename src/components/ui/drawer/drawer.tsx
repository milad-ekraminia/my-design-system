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
}

const Drawer: React.FC<DrawerProps> = ({
  isOpen,
  onClose,
  children,
  title,
}) => {
  // if (!isOpen) return null;

  return ReactDOM.createPortal(
    <>
      <div
        className={getClassNames("sideBar-modal-overlay", [
          [isOpen, "expanded"],
        ])}
      >
        <div className="sideBar-modal-content">
          <div>
            <div className="sideBar-modal-content-header">
              <span className="sideBar-modal-content-header__title">
                {title}
              </span>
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
      </div>
      {isOpen && (
        <button onClick={onClose} className="drawer-outside-click"></button>
      )}
    </>,
    document.body
  );
};

export default Drawer;
