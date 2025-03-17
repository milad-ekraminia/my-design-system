import { LightSvg } from "@/assets/icons/light-svg";
import { NightSvg } from "@/assets/icons/night-svg";
import { SingleUserSvg } from "@/assets/icons/single-user-svg";
import Tabs from "@/components/ui/tabs/tabs";
import Somms from "@/assets/images/soms.png";
// import Swem from "@/assets/images/swem.png";
import { useState } from "react";
import { SignOutSvg } from "@/assets/icons/sign-out-svg";
import UserAvatar from "@/components/ui/user-avatar/user-avatar";
import { PortalDropdownWrapper } from "@/components/ui/dropdown/portal-dropdown-wrapper/portal-dropdown-wrapper";
import "../sidebar.scss";
import ProfileModal from "./profile-modal";
import Drawer from "@/components/ui/drawer/drawer";
import { Button } from "@/components/ui/button/button";
interface SibdeBarDropdownProps {
  isExpanded: boolean;
}
export const SibdeBarDropdown = ({ isExpanded }: SibdeBarDropdownProps) => {
  // const [activeWorkspace, setActiveWorkspace] = useState(0);
  const [showModal, setShowModal] = useState(false);
  const tabs = [
    { id: 0, icon: <LightSvg />, title: "Light", active: true, value: "light" },
    { id: 1, icon: <NightSvg />, title: "night", active: false, value: "dark" },
  ];
  const linkItems = [
    {
      id: 0,
      icon: <SingleUserSvg />,
      title: "Profili görüntüle",
    },
  ];
  // const handleWorkspaceClick = (workspaceId: number) => {
  //   setActiveWorkspace(workspaceId);
  // };
  const dropdownContent = (
    <div className="profile-info__dropdown">
      <div className="profile-info__dropdown-upperside">
        {/* {linkItems.map((item) => (
          <button
            className="profile-info__dropdown-link"
            key={item.id}
            onClick={() => {
              setShowModal(true);
            }}
          >
            <div>
              {item.icon}
              <span>{item.title}</span>
            </div>
          </button>
        ))} */}
        <Button
          variant="secondary"
          onClick={() => {
            setShowModal(true);
          }}
          leftIcon={linkItems[0]?.icon}
        >
          {linkItems[0]?.title}
        </Button>
        <Tabs
          tabs={tabs}
          activeTab={"Test 2"}
          onTabClick={(tabIndex) => console.log(`Tab ${tabIndex} clicked`)}
        />
      </div>
      <div className="profile-info__dropdown-lowerside">
        {/* <span className="profile-info__dropdown-lowerside-title">
          Switch workspace
        </span> */}
        <div className="profile-info__dropdown-lowerside-workspace">
          {/* <button
            className={`workspace-item`}
            onClick={() => {
              handleWorkspaceClick(0);
            }}
          >
            <div className="workspace-item-data">
              <div className="workspace-item-content">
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
            </div>
          </button> */}
          <button
            className={`workspace-item`}
            // onClick={() => {
            //   handleWorkspaceClick(1);
            // }}
          >
            <div className="workspace-item-data">
              <div className="workspace-item-content">
                <img src={Somms} alt="soms" className="" />
                <div className="workspace-item-details">
                  <span className="workspace-name">SWEM</span>
                  <span className="workspace-email">alivali@atolla.com</span>
                </div>
              </div>
              {/* <div
                className={`workspace-icon ${
                  activeWorkspace == 1 ? "active" : ""
                }`}
              /> */}
            </div>
          </button>
        </div>
      </div>
      <div className="profile-info__dropdown-bottom">
        <div className="">
          <SignOutSvg />
          <span className="">Çıkış yap</span>
        </div>
      </div>
    </div>
  );

  return (
    <>
      <button className="expand-button">
        <PortalDropdownWrapper
          toggleBtn={<UserAvatar isExpanded={isExpanded} />}
          closeButton={false}
          direction={"up"}
          leftOffset={65}
          yOffset={-200}
          closeOnClick
        >
          {dropdownContent}
        </PortalDropdownWrapper>
      </button>
      <Drawer
        isOpen={showModal}
        onClose={() => {
          setShowModal(false);
        }}
        title={"Hesap Bilgileri"}
        onSubmit={() => {}}
        submitBtnText="Onayla"
        closeBtnText="Vazgeç"
        hasFooter={false}
      >
        <ProfileModal />
      </Drawer>
    </>
  );
};
