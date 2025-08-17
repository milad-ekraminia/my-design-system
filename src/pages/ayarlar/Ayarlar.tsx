import MainLayout from "@/components/layouts/page-layout/main-layout";
import GeneralModalSms from "@/components/pages/settings/modals/general-sms-modal";
import KvkkDrawer from "@/components/pages/settings/modals/kvkk-drawer";
import { PlannedSmsSection } from "@/components/pages/settings/planned-sms/planned-sms-section";
import { SettingsCards } from "@/components/pages/settings/settings-cards";
import { SettingsRolesTable } from "@/components/pages/settings/settings-roles-table";
import { SettingsUsersTable } from "@/components/pages/settings/settings-users-table";
import { UnPlannedSmsSection } from "@/components/pages/settings/unplanned-sms/unplanned-sms-section";
import Drawer from "@/components/ui/drawer/drawer";
import { useState } from "react";

const Ayarlar = () => {
  const [activeSection, setActiveSection] = useState<string>("");
  const [showModal, setShowModal] = useState(false);
  const [showDrawer, setShowDrawer] = useState(false);
  const handleSectionClick = (section: string) => {
    if (section == "general") {
      setShowModal(true);
    } else if (section == "kvkk") {
      setShowDrawer(true);
    } else {
      setActiveSection(section);
    }
  };
  const handleCloseModal = () => {
    setShowModal(false);
  };
  const closeDrawer = () => {
    setShowDrawer(false);
  };
  const handleConfirm = () => {
    setShowModal(false);
  };
  return (
    <MainLayout title="Ayarlar" hasNotification={false}>
      <div className="settings-container">
        {!activeSection && (
          <SettingsCards
            handleSectionClick={(section: string) =>
              handleSectionClick(section)
            }
          />
        )}
        {activeSection == "unPlanned" && (
          <UnPlannedSmsSection handlebackClick={handleSectionClick} />
        )}
        {activeSection == "planned" && (
          <PlannedSmsSection handlebackClick={handleSectionClick} />
        )}
        {activeSection == "users-table" && (
          <SettingsUsersTable handlebackClick={handleSectionClick} />
        )}
        {activeSection == "roles-table" && (
          <SettingsRolesTable handlebackClick={handleSectionClick} />
        )}
      </div>
      <Drawer
        isOpen={showModal}
        onClose={handleCloseModal}
        title={"Genel SMS Ayarlan"}
        onSubmit={handleCloseModal}
        submitBtnText="Kaydet"
        closeBtnText="Vazgeç"
      >
        <GeneralModalSms />
      </Drawer>
      <Drawer
        isOpen={showDrawer}
        onClose={closeDrawer}
        onSubmit={handleConfirm}
        title={"KVKK Ayarları"}
        submitBtnText="Kaydet"
        closeBtnText="Vazgeç"
      >
        <KvkkDrawer />
      </Drawer>
    </MainLayout>
  );
};
export default Ayarlar;
