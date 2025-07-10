import MainLayout from "@/components/layouts/page-layout/main-layout";
import OutageCards from "@/components/pages/outage/outage-cards";
import OutageTable from "@/components/pages/outage/outage-table";

const UnplannedOutage = () => {
  return (
    <MainLayout
      title="Plansız Kesintiler"
      hasRefresh={true}
      className="layout__page__outage"
    >
      <OutageCards />
      <OutageTable />
    </MainLayout>
  );
};

export default UnplannedOutage;
