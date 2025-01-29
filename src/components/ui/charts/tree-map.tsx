import { ApexOptions } from "apexcharts";
import Chart from "react-apexcharts";

const TreeMap = ({ data, labels }: any) => {
  const series = [
    {
      data: [
        {
          x: "New Delhi",
          y: 218,
        },
        {
          x: "Kolkata",
          y: 149,
        },
        {
          x: "Mumbai",
          y: 184,
        },
        {
          x: "Ahmedabad",
          y: 55,
        },
        {
          x: "Bangaluru",
          y: 84,
        },
        {
          x: "Pune",
          y: 31,
        },
        {
          x: "Chennai",
          y: 70,
        },
        {
          x: "Jaipur",
          y: 30,
        },
        {
          x: "Surat",
          y: 44,
        },
        {
          x: "Hyderabad",
          y: 68,
        },
        {
          x: "Lucknow",
          y: 28,
        },
        {
          x: "Indore",
          y: 19,
        },
        {
          x: "Kanpur",
          y: 29,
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
    // labels: ["Team A", "Team B", "Team C", "Team D", "Team E"],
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
              to: 300,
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
    <Chart options={chartOptions} series={series} type="treemap" height={230} />
  );
};

export default TreeMap;
