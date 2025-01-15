import MainLayout from "@/components/layouts/pages/main-layout";
import { CardColumn } from "@/components/pages/raporlar/card-column";
import { RaporlarTable } from "@/components/pages/raporlar/raporlar-table";

export const Raporlar = () => {
  return (
    <MainLayout title="Raporlar">
      <CardColumn />
      <RaporlarTable />
    </MainLayout>
  );
};
