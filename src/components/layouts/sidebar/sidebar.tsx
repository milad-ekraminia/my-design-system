import "./sidebar.scss";
import logo from "@/assets/images/logo.svg";
import { Link, useLocation } from "react-router-dom";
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
    <>
      <nav className={getClassNames("sidebar", [[isExpanded, "expanded"]])}>
        <div className="sidebar__navigation">
          <div className="sidebar__logo">
            <img className="pic" src={logo} alt="logo" />
          </div>
          <ul
            className={getClassNames("sidebar__menu", [
              [isExpanded, "expanded"],
            ])}
          >
            {NAV_ITEMS.map(({ Icon, id, route, title }: ItemsProps) => {
              return (
                <li
                  className={getClassNames("sidebar__menu__item", [
                    [pathname === route, "active"],
                    [isExpanded, "expanded"],
                  ])}
                  key={id}
                >
                  <Link to={route} className={isExpanded ? "nav-link" : ""}>
                    <span>
                      <Icon
                        {...(pathname === route
                          ? { stroke: "var(--brand-600)" }
                          : {})}
                      />
                    </span>
                    {isExpanded && (
                      <h2
                        className={getClassNames("title", [
                          [pathname === route, "active"],
                        ])}
                      >
                        {title}
                      </h2>
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
        <div
          className={getClassNames("profile-info", [
            [isExpanded === true, "expanded"],
          ])}
        >
          <button className="profile-info__expand" onClick={toggleSidebar}>
            <ExpandSvg />
          </button>
          <SibdeBarDropdown isExpanded={isExpanded}/>
        </div>
      </nav>
      {isExpanded && (
        <button
          onClick={toggleSidebar}
          className="sidebar-outside-click"
        ></button>
      )}
    </>
  );
};

export default Sidebar;
