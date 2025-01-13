import "./sidebar.scss";
import logo from "@/assets/images/soms-log.png";
import { useLocation } from "react-router-dom";
import { SibdeBarDropdown } from "./sidebar-dropdown/sidebar-dropdown";
import { ExpandSvg } from "@/assets/icons/finder-browser-svg";
import { useState } from "react";
import { ItemsProps, NAV_ITEMS } from "@/helpers/data/nav-items";
import { getClassNames } from "@/helpers/get-class-names";

const Sidebar = () => {
  const [isExpanded, setIsExpanded] = useState<boolean>(false);
  const { pathname } = useLocation();

  const toggleSidebar = () => {
    setIsExpanded((prev) => !prev);
  };

  return (
    <nav className={getClassNames("sidebar", [[isExpanded, "expanded"]])}>
      <div className="content-wrapper">
        <div className="navigation-container">
          <div className="logo-container">
            <img className="logo" src={logo} alt="logo" />
          </div>
          <ul
            className={getClassNames("navigation", [[isExpanded, "expanded"]])}
          >
            {NAV_ITEMS.map(
              ({
                Icon,
                id,
                route,
                activeProps,
                title,
              }: ItemsProps) => {
                return (
                  <li
                    className={getClassNames("navigation-item", [
                      [pathname === route, "active"],
                      [isExpanded, "expanded"],
                    ])}
                    key={id}
                  >
                    <button className="nav-button">
                      <span>
                        <Icon {...(pathname === route ? activeProps : {})} />
                      </span>
                      {isExpanded && <h2 className={getClassNames("title", [[isExpanded, "expanded"]])}>{title}</h2>}
                    </button>
                  </li>
                );
              }
            )}
          </ul>
        </div>
        <div
          className={getClassNames("profile-info", [
            [isExpanded === true, "expanded"],
          ])}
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
