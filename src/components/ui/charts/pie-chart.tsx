import { ApexOptions } from "apexcharts";
import Chart from "react-apexcharts";

const PieChart = ({ data, labels }: any) => {
  const chartOptions: ApexOptions = {
    chart: {
      width: 400,
      //   animations: animationConfig,
    },
    labels: ["Team A", "Team B", "Team C", "Team D", "Team E"],
    legend: {
      position: "bottom",
      // offsetY: 10
    },
    colors: ["#5596e6", "#59e2c4", "#64748B"], // colors for Offline, Online, Passive
    dataLabels: {
      style: {
        fontSize: "16px",
      },
    },
  };

  return (
    <Chart
      options={chartOptions}
      series={[44, 55, 13, 43, 22]}
      type="pie"
      height={230}
    />
  );
};

export default PieChart;
