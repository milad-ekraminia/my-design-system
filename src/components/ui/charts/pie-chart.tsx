import { ApexOptions } from "apexcharts";
import Chart from "react-apexcharts";

interface PieChartProps {
  series: number[];
  labels: string[];
}

const PieChart = ({ series, labels }: PieChartProps) => {
  const chartOptions: ApexOptions = {
    chart: {
      type: "pie",
      //   animations: animationConfig,
    },
    labels,
    legend: {
      show: false,
    },
    colors: ["#2E90FA", "#B2DDFF"], // colors for Offline, Online, Passive
    dataLabels: {
      enabled: false,
    },
    tooltip: {
      custom: function ({ series, seriesIndex, w }) {
        const value = series?.[seriesIndex]; // Get the value
        const label = w.config.labels?.[seriesIndex]; // Get the corresponding label

        return `
          <div class="donut-tooltip">
            <span>${label}: ${value ?? "No Data"}</span>
          </div>
        `;
      },
    },
    states: {
      hover: {
        filter: {
          type: "none",
        },
      },
      active: {
        filter: {
          type: "none",
        },
      },
    },
  };

  return (
    <div>
      <Chart options={chartOptions} series={series} type="pie" height={170} />
    </div>
  );
};

export default PieChart;
