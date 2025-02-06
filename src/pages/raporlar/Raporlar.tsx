import MainLayout from "@/components/layouts/page-layout/main-layout";
import { CardColumn } from "@/components/pages/reports/card-column";
import { ReportsTable } from "@/components/pages/reports/reports-table";

export const Raporlar = () => {
  return (
    <MainLayout hasNotification={false} title="Raporlar">
      <CardColumn />
      <ReportsTable />
    </MainLayout>
  );
};
