import { LightSvg } from "@/assets/icons/light-svg";
import { NightSvg } from "@/assets/icons/night-svg";
import { SingleUserSvg } from "@/assets/icons/single-user-svg";
import { DropdownWrapper } from "@/components/ui/dropdown/dropdown-wrapper/drop-down-wrapper";
import Tabs from "@/components/ui/tabs/tabs";
import { Link } from "react-router-dom";
import Somms from "@/assets/images/soms.png";
import Swem from "@/assets/images/swem.png";
import { useState } from "react";
import { SignOutSvg } from "@/assets/icons/sign-out-svg";
import UserAvatar from "@/components/ui/user-avatar/user-avatar";
import { RefreshSvg } from "@/assets/icons/refresh-svg";
import { DarkGearSvg } from "@/assets/icons/dark-gear-svg";
interface SibdeBarDropdownProps {
  isExpanded: boolean;
}
export const SibdeBarDropdown = ({ isExpanded }: SibdeBarDropdownProps) => {
  const [activeWorkspace, setActiveWorkspace] = useState(0);
  const tabs = [
    { id: 0, icon: <LightSvg />, title: "Light", active: true, value: "light" },
    { id: 1, icon: <NightSvg />, title: "night", active: false, value: "dark" },
  ];
  const linkItems = [
    {
      id: 0,
      icon: <SingleUserSvg />,
      title: "Profili görüntüle",
      link: "/profile",
    },
    {
      id: 0,
      icon: <DarkGearSvg />,
      title: "Ayarlar",
      link: "/settings",
    },
    {
      id: 1,
      icon: <RefreshSvg />,
      title: "Yenile",
      link: "/refresh",
    },
  ];
  const handleWorkspaceClick = (workspaceId: number) => {
    setActiveWorkspace(workspaceId);
  };
  const dropdownContent = (
    <div className="profile-info__dropdown">
      <div className="profile-info__dropdown-upperside">
        {linkItems.map((item) => (
          <Link
            to={item.link}
            className="profile-info__dropdown-link"
            key={item.id}
          >
            <div>
              {item.icon}
              <span>{item.title}</span>
            </div>
          </Link>
        ))}
        <Tabs
          tabs={tabs}
          activeTab={"Test 2"}
          onTabClick={(tabIndex) => console.log(`Tab ${tabIndex} clicked`)}
        />
      </div>
      <div className="profile-info__dropdown-lowerside">
        <span className="profile-info__dropdown-lowerside-title">
          Switch workspace
        </span>
        <div className="profile-info__dropdown-lowerside-workspace">
          <button
            className={`workspace-item`}
            onClick={() => {
              handleWorkspaceClick(0);
            }}
          >
            <div className="">
              <img src={Swem} alt="soms" className="" />
              <div className="workspace-item-details">
                <span className="workspace-name">SWEM</span>
                <span className="workspace-email">alivali@atolla.com</span>
              </div>
            </div>
            <div
              className={`workspace-icon ${
                activeWorkspace == 0 ? "active" : ""
              }`}
            />
          </button>
          <button
            className={`workspace-item`}
            onClick={() => {
              handleWorkspaceClick(1);
            }}
          >
            <div className="">
              <img src={Somms} alt="soms" className="" />
              <div className="workspace-item-details">
                <span className="workspace-name">SWEM</span>
                <span className="workspace-email">alivali@atolla.com</span>
              </div>
            </div>
            <div
              className={`workspace-icon ${
                activeWorkspace == 1 ? "active" : ""
              }`}
            />
          </button>
        </div>
      </div>
      <div className="profile-info__dropdown-bottom">
        <div className="">
          <SignOutSvg />
          <span className="">sign out</span>
        </div>
      </div>
    </div>
  );

  return (
    <button className="expand-button">
      <DropdownWrapper
        toggleBtn={<UserAvatar isExpanded={isExpanded} />}
        closeButton={false}
        direction="right"
      >
        {dropdownContent}
      </DropdownWrapper>
    </button>
  );
};
