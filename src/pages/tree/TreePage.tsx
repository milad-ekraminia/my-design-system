import MainLayout from "@/components/layouts/page-layout/main-layout";
import FilterBox from "@/components/pages/yasam-dongusu/filter-box";
import TreeChart from "@/components/ui/tree-chart/tree-chart";
import { useState } from "react";

const TreePage = () => {
  const [kesintiNumber, setKesintiNumber] = useState<number | null>(null);

  return (
    <MainLayout title="Yaşam Döngüsü" hasNotification={false}>
      <FilterBox
        kesintiNumber={kesintiNumber}
        setKesintiNumber={setKesintiNumber}
      />
      <TreeChart title="TCA423" />
    </MainLayout>
  );
};

export default TreePage;
