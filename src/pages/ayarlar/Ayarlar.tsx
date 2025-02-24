import { TextEditorSvg } from "@/assets/icons/text-editor-svg";
import MainLayout from "@/components/layouts/page-layout/main-layout";
import GeneralModalSms from "@/components/pages/settings/modals/general-sms-modal";
import { SettingsCards } from "@/components/pages/settings/settings-cards";
import { SettingsRolesTable } from "@/components/pages/settings/settings-roles-table";
import { SettingsUsersTable } from "@/components/pages/settings/settings-users-table";
import { SmsSection } from "@/components/pages/settings/sms-section";
import { NotificationModal } from "@/components/ui/notification/notification-modal/notification-modal";
import { plannedSmsTabs, unPlannedSmsTabs } from "@/helpers/data/settings";
import { useState } from "react";

export const Ayarlar = () => {
  const [activeSection, setActiveSection] = useState<string>("");
  const [showModal, setShowModal] = useState(false);
  console.log("🚀 ~ Ayarlar ~ activeSection:", activeSection);
  const [title, setTitle] = useState<string>("");
  const handleSectionClick = (section: string, title?: string) => {
    if (title) {
      setTitle(title);
    }
    if (section == "general") {
      setShowModal(true);
    } else {
      setActiveSection(section);
    }
  };
  const handleCloseModal = () => {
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
          />
        )}
        {activeSection == "planned" && (
          <SmsSection
            handlebackClick={handleSectionClick}
            title={title}
            tabList={plannedSmsTabs}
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
    </MainLayout>
  );
};
