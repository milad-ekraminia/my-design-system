import MainLayout from "@/components/layouts/page-layout/main-layout";
import PlannedOutageApprovedTable from "@/components/pages/outages/planned/approved/planned-outage-approved-table";
import PlannedOutageWaitingTable from "@/components/pages/outages/planned/awaiting/planned-outage-waiting-table";
import PlannedOutageCards from "@/components/pages/outages/planned/shared/card/planned-outage-cards";

const PlannedOutage = () => {
  return (
    <MainLayout
      title="Planlı Kesintiler"
      hasRefresh={true}
      className="layout__page__planned-outage"
      pageKey={"approvedPlannedoutages"}
    >
      <PlannedOutageCards />
      <PlannedOutageWaitingTable />
      <PlannedOutageApprovedTable />
    </MainLayout>
  );
};

export default PlannedOutage;
