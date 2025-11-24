import { LightSvg } from "@/assets/icons/light-svg";
import { NightSvg } from "@/assets/icons/night-svg";
import { SingleUserSvg } from "@/assets/icons/single-user-svg";
import Tabs from "@/components/ui/tabs/tabs";
import Somms from "@/assets/images/soms.png";
import { useEffect, useState } from "react";
import { SignOutSvg } from "@/assets/icons/sign-out-svg";
import UserAvatar from "@/components/ui/user-avatar/user-avatar";
import { PortalDropdownWrapper } from "@/components/ui/dropdown/portal-dropdown-wrapper/portal-dropdown-wrapper";
import "../sidebar.scss";
import ProfileModal from "./profile-modal";
import Drawer from "@/components/ui/drawer/drawer";
import { Button } from "@/components/ui/button/button";
import { useNavigate } from "react-router-dom";
interface SibdeBarDropdownProps {
  isExpanded: boolean;
}
export const SibdeBarDropdown = ({ isExpanded }: SibdeBarDropdownProps) => {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const navigate = useNavigate();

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

  const logout = () => {
    navigate("/signout-callback-oidc");
  };

  useEffect(() => {
    document.documentElement.classList.toggle("dark-theme", theme === "dark");
  }, [theme]);
  const dropdownContent = (
    <div className="profile-info__dropdown">
      <div className="profile-info__dropdown-upperside">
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
          tabs={tabs.map((tab) => ({
            ...tab,
            active: tab.value === theme, // ✅ mark active tab based on state
          }))}
          activeTab={theme}
          onTabClick={setTheme}
        />
      </div>
      <div className="profile-info__dropdown-lowerside">
        <div className="profile-info__dropdown-lowerside-workspace">
          <button className={`workspace-item`}>
            <div className="workspace-item-data">
              <div className="workspace-item-content">
                <img src={Somms} alt="soms" />
                <div className="workspace-item-details">
                  <span className="workspace-name">SOMS</span>
                  <span className="workspace-email">alivali@atolla.com</span>
                </div>
              </div>
            </div>
          </button>
        </div>
      </div>
      <div className="profile-info__dropdown-bottom">
        <div onClick={logout}>
          <SignOutSvg />
          <span>Çıkış yap</span>
        </div>
      </div>
    </div>
  );

  return (
    <>
      <div className="expand-button">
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
      </div>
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
