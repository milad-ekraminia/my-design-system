import "./sidebar.scss";
import logo from "@/assets/images/soms-log.png";
import { IconsProps, NAV_ICONS } from "@/assets/icons";
import { Link, useLocation } from "react-router-dom";
import { SibdeBarDropdown } from "./sidebar-dropdown/sidebar-dropdown";
import { ExpandIcon } from "@/assets/icons/finder-browser-svg";

const Sidebar = () => {
  const { pathname } = useLocation();

  return (
    <nav className="sidebar">
      <div className="navigation-container">
        <div className="logo-container">
          <img className="logo" src={logo} alt="logo" />
        </div>
        <ul className="navigation">
          {NAV_ICONS.map(({ Icon, id, route, activeProps }: IconsProps) => {
            return (
              <li
                className={`navigation-item ${
                  pathname === route ? "navigation-item-active" : ""
                }`}
                key={id}
              >
                <Link to={route}>
                  <Icon {...(pathname === route ? activeProps : {})} />
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
      <div className="profile-info">
        <ExpandIcon />
        {/* TODO:NEED INFORMATION ABOUT HOW WILL THE PROFILE PICTURE AND BADGE MANAGED */}
        <SibdeBarDropdown />
      </div>
    </nav>
  );
};

export default Sidebar;
