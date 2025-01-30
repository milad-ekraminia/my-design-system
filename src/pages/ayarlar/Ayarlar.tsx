import MainLayout from "@/components/layouts/page-layout/main-layout";
import { AyarLarCards } from "@/components/pages/ayarlar/ayarlar-cards";
import { AyarlarRolesTable } from "@/components/pages/ayarlar/ayarlar-roles-table";
import { AyarlarUsersTable } from "@/components/pages/ayarlar/ayarlar-users-table";
import { SmsSection } from "@/components/pages/ayarlar/sms-section";
import { useState } from "react";

export const Ayarlar = () => {
  const [activeSection, setActiveSection] = useState<string>(
    "ayarlar-roles-table"
  );
  const handleSectionClick = (section: string) => {
    setActiveSection(section);
  };
  return (
    <MainLayout title="Ayarlar" hasNotification={false}>
      <div className="ayarlar-container">
        {!activeSection && (
          <AyarLarCards
            handleSectionClick={(section: string) =>
              handleSectionClick(section)
            }
          />
        )}
        {activeSection == "sms" && <SmsSection />}
        {activeSection == "ayarlar-users-table" && <AyarlarUsersTable />}
        {activeSection == "ayarlar-roles-table" && <AyarlarRolesTable />}
      </div>
    </MainLayout>
  );
};
