import React, { useState, useRef, useEffect, ReactElement } from "react";
import "./DropDownWrapper.scss";

interface DropdownProps {
  children: React.ReactNode;
  closeButton?: boolean;
  bottomButtons?: React.ReactNode;
  toggleBtn?: React.ReactNode;
}

export const DropdownWrapper: React.FC<DropdownProps> = ({
  children,
  closeButton = true,
  bottomButtons,
  toggleBtn,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const toggleDropdown = () => setIsOpen(!isOpen);
  const closeDropdown = () => setIsOpen(false);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        closeDropdown();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);
  console.log(isOpen);
  return (
    <div className="dropdown-container " ref={dropdownRef}>
      {toggleBtn && React.isValidElement(toggleBtn)
        ? React.cloneElement(toggleBtn as ReactElement, {
            onClick: toggleDropdown, // Attach the toggle function
          })
        : null}
      {isOpen && (
        <div className="dropdown-content">
          {closeButton && (
            <button className="dropdown-close" onClick={closeDropdown}>
              Close
            </button>
          )}
          <div className="dropdown-body">
            {children}
            {bottomButtons && (
              <div className="dropdown-bottom-buttons">{bottomButtons}</div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
