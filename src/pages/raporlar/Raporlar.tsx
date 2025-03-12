import MainLayout from "@/components/layouts/page-layout/main-layout";
import { ReportsTable } from "@/components/pages/reports/reports-table";

export const Raporlar = () => {
  return (
    <MainLayout hasNotification={false} title="Raporlar">
      <ReportsTable />
    </MainLayout>
  );
};
