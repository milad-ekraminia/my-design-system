import MainLayout from "@/components/layouts/page-layout/main-layout";
import FilterBox from "@/components/pages/yasam-dongusu/filter-box";
import InfoBox from "@/components/pages/yasam-dongusu/info-box";
import { useState } from "react";

const YasamDongusu = () => {
  const [activeStep, setActiveStep] = useState<number>(-1);
  const [kesintiNumber, setKesintiNumber] = useState<number | null>(null);


  return (
    <MainLayout title="Yaşam Döngüsü" hasNotification={false}>
      <FilterBox
        kesintiNumber={kesintiNumber}
        setKesintiNumber={setKesintiNumber}
      />
      <InfoBox
        kesintiNumber={kesintiNumber}
        activeStep={activeStep}
        setActiveStep={setActiveStep}
      />
    </MainLayout>
  );
};

export default YasamDongusu;
