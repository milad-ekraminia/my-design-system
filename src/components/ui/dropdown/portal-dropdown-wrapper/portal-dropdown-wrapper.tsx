import React, { useState, useRef, useLayoutEffect } from "react";
import ReactDOM from "react-dom";
import "./portal-dropdown-wrapper.scss";
import { CloseSvg } from "@/assets/icons/close-svg";

interface PortalDropdownProps {
  title?: string | React.ReactNode;
  children: React.ReactNode;
  closeButton?: boolean;
  bottomButtons?: React.ReactNode;
  toggleBtn?: React.ReactNode;
  leftOffset?: number;
  yOffset?: number;
  direction?: "left" | "right" | "up" | "down";
  closeOnClick?: boolean;
  className?: string;

  /** Controlled usage (optional) */
  isDropdownOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
}

export const PortalDropdownWrapper: React.FC<PortalDropdownProps> = ({
  title,
  children,
  closeButton = true,
  bottomButtons,
  toggleBtn,
  leftOffset = 0,
  yOffset = 0,
  direction = "down",
  closeOnClick = false,
  className = "",

  isDropdownOpen,
  onOpenChange,
}) => {
  /** Uncontrolled fallback */
  const [internalOpen, setInternalOpen] = useState(false);

  const isControlled = typeof isDropdownOpen === "boolean";
  const isOpen = isControlled ? isDropdownOpen : internalOpen;

  const setOpen = (open: boolean) => {
    if (isControlled) {
      onOpenChange?.(open);
    } else {
      setInternalOpen(open);
    }
  };

  const [position, setPosition] = useState<{
    top: number;
    left: number;
  } | null>(null);

  const dropdownRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const toggleDropdown = () => setOpen(!isOpen);

  const closeDropdown = () => {
    setOpen(false);
    setPosition(null);
  };

  /** Position calculation */
  useLayoutEffect(() => {
    if (!isOpen || !buttonRef.current) return;

    const buttonRect = buttonRef.current.getBoundingClientRect();

    let newLeft = buttonRect.left + leftOffset;
    let newTop =
      direction === "up"
        ? buttonRect.top + yOffset
        : buttonRect.bottom + yOffset;

    if (dropdownRef.current) {
      const dropdownRect = dropdownRef.current.getBoundingClientRect();

      if (newLeft + dropdownRect.width > window.innerWidth) {
        newLeft = window.innerWidth - dropdownRect.width - 10;
      } else if (newLeft < 0) {
        newLeft = 10;
      }

      if (newTop + dropdownRect.height > window.innerHeight) {
        newTop = buttonRect.top - dropdownRect.height;
      } else if (newTop < 0) {
        newTop = buttonRect.bottom;
      }
    }

    setPosition({ top: newTop, left: newLeft });
  }, [isOpen, direction, leftOffset, yOffset]);

  /** Outside click */
  useLayoutEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node) &&
        !buttonRef.current?.contains(event.target as Node)
      ) {
        closeDropdown();
      }
    };

    document.addEventListener("mousedown", handleClickOutside, true);
    return () =>
      document.removeEventListener("mousedown", handleClickOutside, true);
  }, []);

  const clickHandler = () => {
    if (closeOnClick) {
      closeDropdown();
    }
  };

  return (
    <div className="dropdown-container">
      <button ref={buttonRef} onClick={toggleDropdown}>
        {toggleBtn}
      </button>

      {isOpen &&
        position &&
        ReactDOM.createPortal(
          <div
            className={`portal-dropdown-content dropdown-${direction} ${className}`}
            ref={dropdownRef}
            onClick={clickHandler}
            style={{
              position: "absolute",
              top: position.top,
              left: position.left,
              zIndex: 99999,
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
