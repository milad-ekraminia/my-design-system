import { LightSvg } from "@/assets/icons/light-svg";
import { NightSvg } from "@/assets/icons/night-svg";
import { SingleUserSvg } from "@/assets/icons/single-user-svg";
import Tabs from "@/components/ui/tabs/tabs";
import { useContext, useEffect, useState } from "react";
import { SignOutSvg } from "@/assets/icons/sign-out-svg";
import UserAvatar from "@/components/ui/user-avatar/user-avatar";
import { PortalDropdownWrapper } from "@/components/ui/dropdown/portal-dropdown-wrapper/portal-dropdown-wrapper";
import "../sidebar.scss";
import ProfileModal from "./profile-modal";
import Drawer from "@/components/ui/drawer/drawer";
import { Button } from "@/components/ui/button/button";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "react-oauth2-code-pkce";
import { getInitials } from "@/helpers/get-initialls";
import { useDispatch, useSelector } from "react-redux";
import { setTheme, ThemeMode } from "@/store/app/theme-slice";

interface SibdeBarDropdownProps {
  isExpanded: boolean;
}
export const SibdeBarDropdown = ({ isExpanded }: SibdeBarDropdownProps) => {
  const { tokenData } = useContext(AuthContext);
  const dispatch = useDispatch();

  const theme = useSelector((state: any) => state.theme.mode);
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
  const firstName = tokenData?.given_name ?? "";
  const lastName = tokenData?.family_name ?? "";
  const initials = getInitials(`${firstName} ${lastName}`);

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
          onTabClick={(value:any) => {
            // value is "light" | "dark" in your Tabs component
            dispatch(setTheme(value as ThemeMode));
          }}
        />
      </div>
      <div className="profile-info__dropdown-lowerside">
        <div className="profile-info__dropdown-lowerside-workspace">
          <button className={`workspace-item`}>
            <div className="workspace-item-data">
              <div className="workspace-item-content">
                <div className="workspace-item-content__avatar">{initials}</div>
                <div className="workspace-item-details">
                  <span className="workspace-name">SOMS</span>
                  <span className="workspace-email">{tokenData?.email}</span>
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
          toggleBtn={
            <UserAvatar
              tokenData={tokenData}
              initials={initials}
              isExpanded={isExpanded}
            />
          }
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
        <ProfileModal tokenData={tokenData} />
      </Drawer>
    </>
  );
};
