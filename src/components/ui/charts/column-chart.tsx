import { ApexOptions } from "apexcharts";
import Chart from "react-apexcharts";

const ColumnChart = () => {
  const series = [
    {
      name: "Kesinti Sayisi",
      data: [44, 55, 57, 56, 61, 58, 63, 60, 66],
    },
  ];

  const options: ApexOptions = {
    chart: {
      type: "bar",
      height: 350,
      toolbar: { show: false },
    },
    plotOptions: {
      bar: {
        horizontal: false,
        columnWidth: "55%",
        borderRadius: 5,
        borderRadiusApplication: "end",
      },
    },
    dataLabels: { enabled: false },
    stroke: { show: true, width: 2, colors: ["transparent"] },
    legend: { show: false },
    xaxis: {
      categories: [
        "Feb",
        "Mar",
        "Apr",
        "May",
        "Jun",
        "Jul",
        "Aug",
        "Sep",
        "Oct",
      ],
    },
    fill: {
      colors: ["#D1E9FF"],
    },
  };

  return (
    <div className="donut-chart-container">
      <Chart options={options} series={series} type="bar" height={322} />
    </div>
  );
};

export default ColumnChart;
