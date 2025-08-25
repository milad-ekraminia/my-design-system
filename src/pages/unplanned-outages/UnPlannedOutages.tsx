import MainLayout from "@/components/layouts/page-layout/main-layout";
import UnplannedOutageCards from "@/components/pages/unplanned-outage/unplanned-outage-cards";
import UnplannedOutageTable from "@/components/pages/unplanned-outage/unplanned-outage-table";

const UnplannedOutage = () => {
  return (
    <MainLayout
      title="Plansız Kesintiler"
      hasRefresh={true}
      className="layout__page__outage"
      pageKey={"unplannedOutage"}
    >
      <UnplannedOutageCards />
      <UnplannedOutageTable />
    </MainLayout>
  );
};

export default UnplannedOutage;
