import MainLayout from "@/components/layouts/page-layout/main-layout";
import { CardColumn } from "@/components/pages/raporlar/card-column";
import { RaporlarTable } from "@/components/pages/raporlar/raporlar-table";

export const Raporlar = () => {
  return (
    <MainLayout hasNotification={false} title="Raporlar">
      <CardColumn />
      <RaporlarTable />
    </MainLayout>
  );
};
