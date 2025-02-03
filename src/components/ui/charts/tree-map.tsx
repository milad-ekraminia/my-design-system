import { ApexOptions } from "apexcharts";
import Chart from "react-apexcharts";
import "./charts.scss"

// TODO: Implement types here
const TreeMap = ({ data }: any) => {
  const series = [
    {
      data: [
        {
          x: "Diyarbakır(8k)",
          y: 600,
        },
        {
          x: "Batman(120)",
          y: 149,
        },
        {
          x: "Siirt(100)",
          y: 184,
        },
        {
          x: "Şırnak(8k)",
          y: 55,
        },
        {
          x: "Mardin(2k)",
          y: 84,
        },
        {
          x: "Şanlıurfa(2k)",
          y: 31,
        },
      ],
    },
  ];
  const chartOptions: ApexOptions = {
    chart: {
      type: "treemap",
      toolbar: {
        show: false,
      },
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
    plotOptions: {
      treemap: {
        enableShades: false,
        colorScale: {
          ranges: [
            {
              from: 0,
              to: 20,
              color: "#84CAFF",
            },
            {
              from: 20,
              to: 60,
              color: "#2E90FA",
            },
            {
              from: 60,
              to: 100,
              color: "#1570EF",
            },
            {
              from: 100,
              to: 150,
              color: "#175CD3",
            },
            {
              from: 150,
              to: 200,
              color: "#53B1FD",
            },
            {
              from: 200,
              to: 800,
              color: "#1849A9",
            },
          ],
        },
      },
    },
    dataLabels: {
      style: {
        fontSize: "14px",
      },
    },
  };

  return (
    <div className="chart-wrapper">
      <Chart
        options={chartOptions}
        series={series}
        type="treemap"
        height={300}
      />
    </div>
  );
};

export default TreeMap;
