import MainLayout from "@/components/layouts/page-layout/main-layout";
import PlannedOutageApprovedTable from "@/components/pages/planned-outage/planned-outage-approved-table";
import UnplannedOutageCards from "@/components/pages/planned-outage/planned-outage-cards";
import PlannedOutageWaitingTable from "@/components/pages/planned-outage/planned-outage-waiting-table";

const PlannedOutage = () => {
  return (
    <MainLayout
      title="Planlı Kesintiler"
      hasRefresh={true}
      className="layout__page__planned-outage"
      pageKey={"plannedOutage"}
    >
      <UnplannedOutageCards />
      <PlannedOutageWaitingTable />
      <PlannedOutageApprovedTable />
    </MainLayout>
  );
};

export default PlannedOutage;
