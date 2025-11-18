import DashboardCards from "../dashboard-cards";
import DashboardMap from "../../map-graph/dashboard-map";
import DashboardSubCards from "../dashboard-sub-cards";
import { useNumberOfOutagesCityAndDistrict } from "@/hooks/dashboard";
import { useTabContext } from "@/providers/dashboard-tabs/tabs-context";

const overviewLegendItems = [
  { label: "Kesinti Yok", color: "#EFF8FF" },
  { label: "0-10", color: "#D1E9FF" },
  { label: "10-50", color: "#B2DDFF" },
  { label: "50-100", color: "#FEDF89" },
  { label: "100-200", color: "#FEC84B" },
  { label: "200+", color: "#F97066" },
];

const OverviewContent = () => {
  const context = useTabContext();

  const response = useNumberOfOutagesCityAndDistrict({
    referenceDate: context?.activeDate,
    dateType: context?.activePeriod ?? 1,
  });
  return (
    <>
      <DashboardCards />
      <DashboardMap
        title="İl Bazlı Kesinti Sayıları"
        legendItems={overviewLegendItems}
        isLoading={false}
        data={response?.data}
      />
      <DashboardSubCards />
    </>
  );
};

export default OverviewContent;
