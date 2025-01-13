import "./sidebar.scss";
import logo from "@/assets/images/soms-log.png";
import { useLocation } from "react-router-dom";
import { SibdeBarDropdown } from "./sidebar-dropdown/sidebar-dropdown";
import { ExpandSvg } from "@/assets/icons/finder-browser-svg";
import { useState } from "react";
import { ItemsProps, NAV_ITEMS } from "@/helpers/data/nav-items";
import { ChevronRightSvg } from "@/assets/icons/chevron-right-svg";

const Sidebar = () => {
  const [isExpanded, setIsExpanded] = useState<boolean>(false);
  const { pathname } = useLocation();

  const toggleSidebar = () => {
    setIsExpanded((prev) => !prev);
  };

  return (
    <nav className={`sidebar ${isExpanded ? "sidebar-expanded" : ""}`}>
      <div className="content-wrapper">
        <div className="navigation-container">
          <div className="logo-container">
            <img className="logo" src={logo} alt="logo" />
          </div>
          <ul
            className={`navigation ${isExpanded ? "navigation-expanded" : ""}`}
          >
            {NAV_ITEMS.map(
              ({
                Icon,
                id,
                route,
                activeProps,
                title,
                subMenu,
              }: ItemsProps) => {
                return (
                  <li
                    className={`navigation-item ${
                      pathname === route ? "navigation-item-active" : ""
                    } ${isExpanded ? "navigation-item-expanded" : ""}`}
                    key={id}
                  >
                    <button className="nav-button">
                      <span>
                        <Icon {...(pathname === route ? activeProps : {})} />
                      </span>
                      {isExpanded && <h2 className="title">{title}</h2>}
                    </button>
                    {subMenu && isExpanded && <ChevronRightSvg />}
                  </li>
                );
              }
            )}
          </ul>
        </div>
        <div
          className={`profile-info ${
            isExpanded ? "profile-info-expanded" : ""
          }`}
        >
          <button className="expand-button" onClick={toggleSidebar}>
            <ExpandSvg />
          </button>
          {/* TODO:NEED INFORMATION ABOUT HOW WILL THE PROFILE PICTURE AND BADGE MANAGED */}
          <SibdeBarDropdown />
        </div>
      </div>
    </nav>
  );
};

export default Sidebar;
