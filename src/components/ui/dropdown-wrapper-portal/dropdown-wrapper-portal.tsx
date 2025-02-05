import React, { useState, useRef, useLayoutEffect } from "react";
import ReactDOM from "react-dom";
import "./dropdown-wrapper-portal.scss";
import { CloseSvg } from "@/assets/icons/close-svg";

interface PortalDropdownProps {
  title?: string | React.ReactNode;
  children: React.ReactNode;
  closeButton?: boolean;
  bottomButtons?: React.ReactNode;
  toggleBtn?: React.ReactNode;
  leftOffset?: number;
  direction?: "left" | "right" | "up" | "down";
}

export const DropdownWrapperPortal: React.FC<PortalDropdownProps> = ({
  title,
  children,
  closeButton = true,
  bottomButtons,
  toggleBtn,
  leftOffset = 0,
  direction = "down",
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [position, setPosition] = useState<{
    top: number;
    left: number;
  } | null>(null);

  const dropdownRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const toggleDropdown = () => setIsOpen((prev) => !prev);

  const closeDropdown = () => {
    setIsOpen(false);
    setPosition(null); // Reset position when closing
  };

  // Use useLayoutEffect to calculate position before rendering
  useLayoutEffect(() => {
    if (isOpen && buttonRef.current) {
      const buttonRect = buttonRef.current.getBoundingClientRect();

      let newLeft = buttonRect.left + leftOffset;
      let newTop = direction === "up" ? buttonRect.top : buttonRect.bottom;

      // Ensure dropdown stays within viewport
      if (dropdownRef.current) {
        const dropdownRect = dropdownRef.current.getBoundingClientRect();

        // Adjust horizontal position
        if (newLeft + dropdownRect.width > window.innerWidth) {
          newLeft = window.innerWidth - dropdownRect.width - 10;
        } else if (newLeft < 0) {
          newLeft = 10;
        }

        // Adjust vertical position
        if (newTop + dropdownRect.height > window.innerHeight) {
          newTop = buttonRect.top - dropdownRect.height;
        } else if (newTop < 0) {
          newTop = buttonRect.bottom;
        }
      }

      setPosition({ top: newTop, left: newLeft });
    }
  }, [isOpen, direction, leftOffset]);

  useLayoutEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node) &&
        buttonRef.current !== event.target
      ) {
        closeDropdown();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  if (!isOpen || !position)
    return (
      <div className="dropdown-container">
        <button ref={buttonRef} onClick={toggleDropdown}>
          {toggleBtn}
        </button>
      </div>
    );

  return (
    <div className="dropdown-container">
      <button ref={buttonRef} onClick={toggleDropdown}>
        {toggleBtn}
      </button>
      {ReactDOM.createPortal(
        <div
          className={`portal-dropdown-content dropdown-${direction}`}
          ref={dropdownRef}
          style={{
            position: "absolute",
            top: `${position.top}px`,
            left: `${position.left}px`,
            zIndex: 9999,
          }}
        >
          {(title || closeButton) && (
            <div className="portal-dropdown-content-header">
              {title && <div className="dropdown-title">{title}</div>}
              {closeButton && (
                <button className="dropdown-close" onClick={closeDropdown}>
                  <CloseSvg />
                </button>
              )}
            </div>
          )}
          <div className="dropdown-body">{children}</div>
          {bottomButtons && (
            <div className="dropdown-bottom-buttons">{bottomButtons}</div>
          )}
        </div>,
        document.body
      )}
    </div>
  );
};
