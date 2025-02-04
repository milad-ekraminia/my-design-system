import MainLayout from "@/components/layouts/page-layout/main-layout";
import BildirimCards from "@/components/pages/bildirim/bildirim-cards";
import BildirimTable from "@/components/pages/bildirim/bildirim-table";

const Bildirim = () => {
  return (
    <MainLayout title="Bildirim" hasNotification={false}>
      <BildirimCards />
      <BildirimTable />
    </MainLayout>
  );
};

export default Bildirim;
