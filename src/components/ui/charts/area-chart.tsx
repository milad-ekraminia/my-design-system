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
      curve: "straight",
    },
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
    legend: {
      horizontalAlign: "left",
    },
  };

  return (
    <div className="fill-map-wrapper ">
      <Chart options={options} series={series} type="area" height="100%" />
    </div>
  );
};

export default AreaChart;
