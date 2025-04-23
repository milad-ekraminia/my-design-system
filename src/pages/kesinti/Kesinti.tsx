import MainLayout from "@/components/layouts/page-layout/main-layout";
import OutageCards from "@/components/pages/outage/outage-cards";
import OutageTable from "@/components/pages/outage/outage-table";

const Kesinti = () => {
  return (
    <MainLayout
      title="Kesintiler"
      hasRefresh={true}
      className="layout__page__outage"
    >
      <OutageCards />

      <OutageTable />
    </MainLayout>
  );
};

export default Kesinti;
