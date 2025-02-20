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
        "Oca 22",
        "Oca 23",
        "Oca 24",
        "Oca 25",
        "Oca 26",
        "Oca 27",
        "Oca 28",
      ],
    },
    markers: {
      size: 5,
    },
    tooltip: {
      marker: {
        show: false,
      },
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
