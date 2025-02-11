import MainLayout from "@/components/layouts/page-layout/main-layout";
import { SettingsCards } from "@/components/pages/settings/settings-cards";
import { SettingsRolesTable } from "@/components/pages/settings/settings-roles-table";
import { SettingsUsersTable } from "@/components/pages/settings/settings-users-table";
import { SmsSection } from "@/components/pages/settings/sms-section";
import { useState } from "react";

export const Ayarlar = () => {
  const [activeSection, setActiveSection] = useState<string>("users-table");
  const handleSectionClick = (section: string) => {
    setActiveSection(section);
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
        {activeSection == "sms" && (
          <SmsSection handlebackClick={handleSectionClick} />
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
