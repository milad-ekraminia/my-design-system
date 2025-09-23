import DashboardCards from "../dashboard-cards";
import DashboardMap from "../../map-graph/dashboard-map";
import DashboardSubCards from "../dashboard-sub-cards";
import { useNumberOfOutagesCityAndDistrict } from "@/hooks/dashboard";
import { useTabContext } from "@/providers/dashboard-tabs/tabs-context";

const overviewLegendItems = [
  { label: "0-10", color: "#D0D5DD" },
  { label: "10-100", color: "#B2DDFF" },
  { label: "100 - x", color: "#2E90FA" },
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
