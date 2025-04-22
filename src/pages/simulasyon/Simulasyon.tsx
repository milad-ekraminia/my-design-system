import MainLayout from "@/components/layouts/page-layout/main-layout";
import TreeChart from "@/components/ui/tree-chart/tree-chart";
import "./simulasyon.scss";

const Simulasyon = () => {
  return (
    <MainLayout hasNotification={false} title="Simulasyon">
      <div className="simulasyon">
        <TreeChart title="" type="simulation" />
      </div>
    </MainLayout>
  );
};

export default Simulasyon;
