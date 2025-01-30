import CustomLegend from "@/components/pages/dashboard/charts/custom-legend";
import "./charts.scss";
import { ApexOptions } from "apexcharts";
import Chart from "react-apexcharts";

interface DonutChartProps {
  series: number[];
}

const DonutChart = ({ series }: DonutChartProps) => {
  const options: ApexOptions = {
    chart: {
      type: "donut",
    },
    labels: ["CRM", "OSOS", "SCADA"],
    colors: ["#175CD3", "#FEC84B", "#2E90FA"],
    plotOptions: {
      pie: {
        donut: {
          size: "45%",
        },
      },
    },
    dataLabels: {
      enabled: false,
    },
    legend: {
      show: false,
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

    responsive: [
      {
        breakpoint: 480,
        options: {
          chart: {
            width: 200,
          },
          legend: {
            position: "bottom",
          },
        },
      },
    ],
  };

  return (
    <div className="donut-chart-container">
      <Chart options={options} series={series} type="donut" height={230} />
      <CustomLegend series={series} />
    </div>
  );
};

export default DonutChart;
