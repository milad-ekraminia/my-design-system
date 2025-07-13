import "./sidebar.scss";
import logo from "@/assets/images/logo.svg";
import { Link, useLocation } from "react-router-dom";
import { SibdeBarDropdown } from "./sidebar-dropdown/sidebar-dropdown";
import { ExpandSvg } from "@/assets/icons/finder-browser-svg";
import { useState } from "react";
import { NAV_ITEMS } from "@/helpers/data/nav-items";
import { getClassNames } from "@/helpers/get-class-names";
import { PortalDropdownWrapper } from "@/components/ui/dropdown/portal-dropdown-wrapper/portal-dropdown-wrapper";

const Sidebar = () => {
  const [isExpanded, setIsExpanded] = useState<boolean>(false);
  const { pathname } = useLocation();
  const [showSubItem, setShowSubItem] = useState();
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
            {NAV_ITEMS.map(({ Icon, id, route, title, children }: any) => {
              return (
                <li
                  className={getClassNames("sidebar__menu__item", [
                    [pathname === route, "active"],
                    [isExpanded, "expanded"],
                  ])}
                  key={id}
                >
                  {!!route && !children ? (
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
                  ) : (
                    <div
                      className={isExpanded ? "nav-parent" : "nav-wrapper-icon"}
                    >
                      <span
                        className="icon-parent"
                        onClick={() => {
                          setShowSubItem(id);
                        }}
                      >
                        {isExpanded ? (
                          <Icon
                            {...(pathname === route
                              ? { stroke: "var(--brand-600)" }
                              : {})}
                          />
                        ) : (
                          <PortalDropdownWrapper
                            toggleBtn={
                              <Icon
                                {...(pathname === route
                                  ? { stroke: "var(--brand-600)" }
                                  : {})}
                              />
                            }
                            closeButton={false}
                            direction="right"
                            yOffset={-50}
                            leftOffset={75}
                          >
                            <ul className="pages-header__actions-refresh-list">
                              {children?.length > 0
                                ? children.map((item: any) => (
                                    <Link
                                      key={item?.id}
                                      to={item?.route}
                                      className={
                                        isExpanded ? "refresh-list-item" : ""
                                      }
                                    >
                                      <h2 className="title-active">
                                        {item?.title}
                                      </h2>
                                    </Link>
                                  ))
                                : null}
                            </ul>
                          </PortalDropdownWrapper>
                        )}
                        <h2
                          className={getClassNames("side-bar__tooltip", [
                            [!isExpanded, "active"],
                          ])}
                        >
                          {title}
                        </h2>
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

                      {showSubItem == id ? (
                        <div className="small-box"></div>
                      ) : null}
                    </div>
                  )}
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
          <SibdeBarDropdown isExpanded={isExpanded} />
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
