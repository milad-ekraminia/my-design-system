import { useState } from "react";
import DetailsCardWrapper from "../details-card-wrapper";
import { StepperDataWrapper } from "../details-wrapper";
import { detailsCardData, stepData } from "@/helpers/data/life-cycle";
import Tabs from "@/components/ui/tabs/tabs";

const OutageDetails = () => {
  const data = stepData[1];
  const [activeTab, setActiveTab] = useState<string>(data.tabs[0].value);
  return (
    <StepperDataWrapper title="Kesinti Detayları">
      <div className="tabs-wrapper">
        <Tabs
          activeTab={activeTab}
          tabs={data.tabs}
          onTabClick={setActiveTab}
        />
      </div>
      <div className="life-cycle-card-wrapper">
        <DetailsCardWrapper data={detailsCardData.data.details} />
        <DetailsCardWrapper data={detailsCardData.data.dates} />
      </div>
    </StepperDataWrapper>
  );
};

export default OutageDetails;
