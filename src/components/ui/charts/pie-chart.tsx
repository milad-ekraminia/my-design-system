import { ApexOptions } from "apexcharts";
import Chart from "react-apexcharts";

interface PieChartProps {
  series: number[];
  labels: string[];
  height: number;
}

const PieChart = ({ series, labels, height }: PieChartProps) => {
  const chartOptions: ApexOptions = {
    chart: {
      type: "pie",
    },
    labels,
    legend: {
      show: false,
    },
    colors: ["#2E90FA", "#B2DDFF"],
    dataLabels: {
      enabled: false,
    },
    tooltip: {
      custom: function ({ series, seriesIndex, w }) {
        const value = series?.[seriesIndex] + '%';
        const label = w.config.labels?.[seriesIndex];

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
    <div className="chart-wrapper">
      <Chart
        options={chartOptions}
        series={series}
        type="pie"
        height={height}
      />
    </div>
  );
};

export default PieChart;
