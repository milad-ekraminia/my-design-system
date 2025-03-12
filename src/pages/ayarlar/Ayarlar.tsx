import { TextEditorSvg } from "@/assets/icons/text-editor-svg";
import MainLayout from "@/components/layouts/page-layout/main-layout";
import GeneralModalSms from "@/components/pages/settings/modals/general-sms-modal";
import KvkkDrawer from "@/components/pages/settings/modals/kvkk-drawer";
import { SettingsCards } from "@/components/pages/settings/settings-cards";
import { SettingsRolesTable } from "@/components/pages/settings/settings-roles-table";
import { SettingsUsersTable } from "@/components/pages/settings/settings-users-table";
import { SmsSection } from "@/components/pages/settings/sms-section";
import Drawer from "@/components/ui/drawer/drawer";
import { NotificationModal } from "@/components/ui/notification/notification-modal/notification-modal";
import { plannedSmsTabs, unPlannedSmsTabs } from "@/helpers/data/settings";
import { useState } from "react";

export const Ayarlar = () => {
  const [activeSection, setActiveSection] = useState<string>("");
  const [showModal, setShowModal] = useState(false);
  const [showDrawer, setShowDrawer] = useState(false);
  const [title, setTitle] = useState<string>("");
  const handleSectionClick = (section: string, title?: string) => {
    if (title) {
      setTitle(title);
    }
    if (section == "general") {
      setShowModal(true);
    } else if (section == "kvkk") {
      setShowDrawer(true);
    } else {
      setActiveSection(section);
    }
      console.log("🚀 ~ handleSectionClick ~ setShowDrawer:", setShowDrawer)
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
            handleSectionClick={(section: string, title?: string) =>
              handleSectionClick(section, title)
            }
          />
        )}
        {activeSection == "unPlanned" && (
          <SmsSection
            handlebackClick={handleSectionClick}
            title={title}
            tabList={unPlannedSmsTabs}
            type={"unPlanned"}
          />
        )}
        {activeSection == "planned" && (
          <SmsSection
            handlebackClick={handleSectionClick}
            title={title}
            tabList={plannedSmsTabs}
            type={'planned'}
          />
        )}
        {activeSection == "users-table" && (
          <SettingsUsersTable handlebackClick={handleSectionClick} />
        )}
        {activeSection == "roles-table" && (
          <SettingsRolesTable handlebackClick={handleSectionClick} />
        )}
      </div>
      <NotificationModal
        isOpen={showModal}
        onClose={handleCloseModal}
        title={"Yeni Kullanıcı Ekleme"}
        onConfirm={handleCloseModal}
        onCancel={handleCloseModal}
        submitButtonText="Kaydet"
        cancelButtonText="Vazgeç"
        footerType="addNotif"
        icon={<TextEditorSvg />}
        modalSize="md"
      >
        <GeneralModalSms />
      </NotificationModal>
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
