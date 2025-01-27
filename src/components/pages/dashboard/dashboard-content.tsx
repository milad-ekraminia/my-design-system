import DashboardCards from "./dashboard-cards";
import DashboardChartCards from "./dashboard-chart-cards";
import DashboardMap from "./dashboard-map";

const DashboardContent = () => {
  return (
    <div className="dashboard-content">
      <DashboardCards />
      <DashboardMap />
      <DashboardChartCards />
    </div>
  );
};

export default DashboardContent;
