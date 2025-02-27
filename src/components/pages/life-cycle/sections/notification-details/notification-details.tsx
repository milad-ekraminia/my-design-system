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
        data={data.data?.[activeTab === "VerifiedNotifications" ? 0 : 1] ?? []}
        columns={
          data?.columns?.[activeTab === "VerifiedNotifications" ? 0 : 1] ?? []
        }
        isLoading={false}
        renderLoading={() => <div>Loading...</div>}
        maxHeight="400px"
      />
    </StepperDataWrapper>
  );
};

export default NotificationDetails;
