import MainLayout from "@/components/layouts/page-layout/main-layout";
import KesintiCards from "@/components/pages/kesinti/kesinti-cards";
import KesintiTable from "@/components/pages/kesinti/kesinti-table";

const Kesinti = () => {
  return (
    <MainLayout title="Kesinti">
      <KesintiCards />
      {/* TODO: CONSIDER REFACTORING TABLE STYLES TO FIT PREVENT ITS OVERFLOW WITH NEW MAIN LAYOUT CHANGES 14JAN */}
      <KesintiTable />
    </MainLayout>
  );
};

export default Kesinti;
