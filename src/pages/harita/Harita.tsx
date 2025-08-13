import MainLayout from "@/components/layouts/page-layout/main-layout";
import React from "react";
const OutageMap = React.lazy(() =>
  import("@/components/ui/map/map")
);
const Harita = () => {
  return (
    <MainLayout title="Harita" hasNotification={true}>
      <OutageMap />
    </MainLayout>
  );
};

export default Harita;
