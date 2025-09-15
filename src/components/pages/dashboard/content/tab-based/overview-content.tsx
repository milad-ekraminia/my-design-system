import DashboardCards from "../dashboard-cards";
import DashboardMap from "../../map-graph/dashboard-map";
import DashboardSubCards from "../dashboard-sub-cards";

const overviewLegendItems = [
  { label: "0-10", color: "#D0D5DD" },
  { label: "100-100", color: "#B2DDFF" },
  { label: "100 - x", color: "#2E90FA" },
];

const OverviewContent = () => {
  return (
    <>
      <DashboardCards />
      <DashboardMap
        title="İl Bazlı Kesinti Sayıları"
        legendItems={overviewLegendItems}
        isLoading={false}
        data={[]}
      />
      <DashboardSubCards />
    </>
  );
};

export default OverviewContent;
