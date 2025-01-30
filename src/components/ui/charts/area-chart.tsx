import { ApexOptions } from "apexcharts";
import Chart from "react-apexcharts";

const AreaChart = () => {
  const series = [
    {
      name: "series1",
      data: [31, 40, 15, 60, 40, 30, 35],
    },
  ];
  const options: ApexOptions = {
    chart: {
      type: "area",
      //   height: 350,
      zoom: {
        enabled: false,
      },
      toolbar: {
        show: false,
      },
    },
    dataLabels: {
      enabled: false,
    },
    stroke: {
      //   show: true,
      curve: "straight",
      //   width: 2,
      //   colors: ["transparent"],
    },
    // legend: {
    //   show: false,
    // },
    xaxis: {
      type: "category",
      categories: [
        "Jan 22",
        "Jan 23",
        "Jan 24",
        "Jan 25",
        "Jan 26",
        "Jan 27",
        "Jan 28",
      ],
    },
    markers: {
      size: 5,
    },

    // yaxis: {
    //   title: {
    //     text: "$ (thousands)",
    //   },
    // },
    // fill: {
    //   opacity: 1,
    // },
    legend: {
      horizontalAlign: "left",
    },
  };

  return (
    <div className="donut-chart-container">
      <Chart options={options} series={series} type="area" height={310} />
    </div>
  );
};

export default AreaChart;
