import MainLayout from "@/components/layouts/page-layout/main-layout";
import { HistoricalNetwork } from "@/components/pages/ogss/historical-network";

export const OGSSHistoricalNetwork = () => {
  return (
    <MainLayout hasNotification={false} title="OGSS - Tarihsel Şebeke">
      <HistoricalNetwork />
    </MainLayout>
  );
};
