import DashboardCards from "../dashboard-cards";
import DashboardMap from "../../map-graph/dashboard-map";
import DashboardSubCards from "../dashboard-sub-cards";
import { useNumberOfOutagesCityAndDistrict } from "@/hooks/dashboard";
import { useTabContext } from "@/providers/dashboard-tabs/tabs-context";

const overviewLegendItems = [
  { label: "Kesinti Yok", color: "#E4E7EC" },
  { label: "0-10", color: "#FEF0C7" },
  { label: "10-50", color: "#FEDF89" },
  { label: "50-100", color: "#FDB022" },
  { label: "100-200", color: "#F79009" },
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
