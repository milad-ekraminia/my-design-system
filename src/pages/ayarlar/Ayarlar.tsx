import MainLayout from "@/components/layouts/page-layout/main-layout";
import { AyarLarCards } from "@/components/pages/ayarlar/ayarlar-cards";
import { SmsSection } from "@/components/pages/ayarlar/sms-section";
import { useState } from "react";

export const Ayarlar = () => {
  const [activeSection, setActiveSection] = useState<string>("1");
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
        {activeSection && <SmsSection />}
      </div>
    </MainLayout>
  );
};
