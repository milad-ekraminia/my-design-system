import { useState } from "react";
import DetailsCardWrapper from "../details-card-wrapper";
import { DetailsWrapper } from "../details-wrapper";
import { detailsCardData, stepData } from "@/helpers/data/yasam-dongusu";
import Tabs from "@/components/ui/tabs/tabs";

const KesintiDetails = () => {
  const data = stepData[1];
  const [activeTab, setActiveTab] = useState<string>(data.tabs[0].title);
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
        <DetailsCardWrapper>
          {detailsCardData.data.details.map((item) => {
            return (
              <li className="details-card-rows" key={item.title}>
                <span className="key">{item.title}</span>
                <span className="value">{item.value}</span>
              </li>
            );
          })}
        </DetailsCardWrapper>
        <DetailsCardWrapper>
          {detailsCardData.data.dates.map((item) => {
            return (
              <li className="details-card-rows" key={item.title}>
                <span className="key">{item.title}</span>
                <span className="value">{item.value}</span>
              </li>
            );
          })}
        </DetailsCardWrapper>
      </div>
    </DetailsWrapper>
  );
};

export default KesintiDetails;
