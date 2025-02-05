import { useState } from "react";
import DetailsCardWrapper from "../details-card-wrapper";
import { DetailsWrapper } from "../details-wrapper";
import { detailsCardData, stepData } from "@/helpers/data/yasam-dongusu";
import Tabs from "@/components/ui/tabs/tabs";

const KesintiDetails = () => {
  const data = stepData[1];
  const [activeTab, setActiveTab] = useState<string>(data.tabs[0].value);
  return (
    <DetailsWrapper title="Kesinti Detayları">
      <div className="tabs-wrapper">
        <Tabs
          activeTab={activeTab}
          tabs={data.tabs}
          onTabClick={setActiveTab}
        />
      </div>
      <div className="details-card-wrapper">
        <DetailsCardWrapper data={detailsCardData.data.details} />
        <DetailsCardWrapper data={detailsCardData.data.dates} />
      </div>
    </DetailsWrapper>
  );
};

export default KesintiDetails;
