import MainLayout from "@/components/layouts/page-layout/main-layout";
import { TreeOutagesWrapper } from "@/components/pages/ogss/outages";

export const OGSSOutages = () => {
  return (
    <MainLayout hasNotification={false} title="OGSS - Kesintiler">
      <TreeOutagesWrapper />
    </MainLayout>
  );
};
