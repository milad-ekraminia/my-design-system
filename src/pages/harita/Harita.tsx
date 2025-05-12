import MainLayout from "@/components/layouts/page-layout/main-layout";
import { OutageMap } from "@/components/ui/map/map";

const Harita = () => {
  return (
    <MainLayout title="Harita" hasNotification={true}>
      <OutageMap />
    </MainLayout>
  );
};

export default Harita;
