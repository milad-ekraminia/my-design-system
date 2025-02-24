import MainLayout from "@/components/layouts/page-layout/main-layout";
import { SettingsCards } from "@/components/pages/settings/settings-cards";
import { SettingsRolesTable } from "@/components/pages/settings/settings-roles-table";
import { SettingsUsersTable } from "@/components/pages/settings/settings-users-table";
import { SmsSection } from "@/components/pages/settings/sms-section";
import { useState } from "react";

export const Ayarlar = () => {
  const [activeSection, setActiveSection] = useState<string>("");
  const [title, setTitle] = useState<string>("");
  const handleSectionClick = (section: string, title?: string) => {
    if (title) {
      setTitle(title);
    }
    setActiveSection(section);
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
        {activeSection == "sms" && (
          <SmsSection handlebackClick={handleSectionClick} title={title} />
        )}
        {activeSection == "users-table" && (
          <SettingsUsersTable handlebackClick={handleSectionClick} />
        )}
        {activeSection == "roles-table" && (
          <SettingsRolesTable handlebackClick={handleSectionClick} />
        )}
      </div>
    </MainLayout>
  );
};
