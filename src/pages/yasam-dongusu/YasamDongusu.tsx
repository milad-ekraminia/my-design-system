import MainLayout from "@/components/layouts/page-layout/main-layout";
import FilterBox from "@/components/pages/yasam-dongusu/filter-box";
import InfoBox from "@/components/pages/yasam-dongusu/info-box";
import { useState } from "react";

const YasamDongusu = () => {
  const [activeStep, setActiveStep] = useState<number>();
  const [status, setStatus] = useState<"inactive" | "active" | "completed">(
    "inactive"
  );
  return (
    <MainLayout title="Yaşam Döngüsü" hasNotification={false}>
      <FilterBox setActiveStep={setActiveStep} />
      <InfoBox status={status} activeStep={activeStep} setActiveStep={setActiveStep} />
    </MainLayout>
  );
};

export default YasamDongusu;
