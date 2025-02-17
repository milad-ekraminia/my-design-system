import Table from "@/components/ui/Table/table";
import Tabs from "@/components/ui/tabs/tabs";
import { stepData } from "@/helpers/data/life-cycle";
import { useState } from "react";
import { StepperDataWrapper } from "../details-wrapper";
const NotificationDetails = () => {
  const data = stepData[0];
  const [activeTab, setActiveTab] = useState<string>(data.tabs[0].value);
  return (
    <StepperDataWrapper title="Bildirim Detayları">
      <div className="tabs-wrapper">
        <Tabs
          activeTab={activeTab}
          tabs={data.tabs}
          onTabClick={setActiveTab}
        />
      </div>
      <Table
        data={data.data}
        columns={data?.columns ?? []}
        rowBgColor="bg-light"
        headerBgColor="bg-dark"
        headerTextColor="text-white"
        hideHeader={false}
        openmasterdetail={false}
        isLoading={false}
        renderLoading={() => <div>Loading...</div>}
        maxHeight="400px"
      />
    </StepperDataWrapper>
  );
};

export default NotificationDetails;
