import DashboardCards from "../dashboard-cards";
import DashboardMap from "../../map-graph/dashboard-map";
import DashboardSubCards from "../dashboard-sub-cards";

const overviewLegendItems = [
  { label: "Sorunsuz", color: "#D0D5DD" },
  { label: "Düşük Kesinti Oranı", color: "#B2DDFF" },
  { label: "Yüksek Kesinti Oranı", color: "#2E90FA" },
];

const OverviewContent = () => {
  return (
    <>
      <DashboardCards />
      <DashboardMap
        title="İlgili Bölge Haritası"
        legendItems={overviewLegendItems}
      />
      <DashboardSubCards />
    </>
  );
};

export default OverviewContent;
