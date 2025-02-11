import DashboardCards from "../dashboard-cards";
import DashboardMap from "../../map-graph/dashboard-map";
import DashboardSubCards from "../dashboard-sub-cards";

const OverviewContent = () => {
  return (
    <>
      <DashboardCards />
      <DashboardMap />
      <DashboardSubCards />
    </>
  );
};

export default OverviewContent;
