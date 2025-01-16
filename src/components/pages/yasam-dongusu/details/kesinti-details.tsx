import { useState } from "react";
import { DetailsWrapper } from "../details-wrapper";
import { stepData } from "@/helpers/data/yasam-dongusu";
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
      <div className="kesinti-double-section">
        {[11, 22].map((item) => (
          <div className="section" key={item}>
            {[1, 2, 3, 4, 5, 6, 7, 8].map((item) => (
              <div className="row" key={item}>
                <span className="row-key">Kesinti Numarası</span>
                <span className="row-value">83523</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </DetailsWrapper>
  );
};

export default KesintiDetails;
