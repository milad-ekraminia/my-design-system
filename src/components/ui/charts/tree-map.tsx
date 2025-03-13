import { ApexOptions } from "apexcharts";
import Chart from "react-apexcharts";
import "./charts.scss";
// import { useState } from "react";
// import {
//   batmanDistricts,
//   diyarbakirDistricts,
//   mardinDistricts,
//   sanliurfaDistricts,
//   siirtDistricts,
//   sirnakDistricts,
//   treeMapProvinces,
// } from "@/helpers/data/tree-map";

// interface treeMapData {
//   x: string;
//   y: number;
// }
interface TreeMapProps {
  seriesData: any;
  handleCityClick: (event: any, chartContext: any, config: any) => void;
}
// TODO: Implement types here
const TreeMap = ({ handleCityClick, seriesData }: TreeMapProps) => {
  // const [seriesData, setSeriesData] = useState(treeMapProvinces);
  // const [clickedOnce, setClickedOnce] = useState(false);

  // const cityDistrictsMap: Record<string, treeMapData[]> = {
  //   "Şanlıurfa(2k)": sanliurfaDistricts,
  //   "Diyarbakır(8k)": diyarbakirDistricts,
  //   "Mardin(2k)": mardinDistricts,
  //   "Batman(120)": batmanDistricts,
  //   "Siirt(100)": siirtDistricts,
  //   "Şırnak(8k)": sirnakDistricts,
  // };

  // const handleCityClick = (event: any, chartContext: any, config: any) => {
  //   if (clickedOnce) return;

  //   const clickedIndex = config?.dataPointIndex;

  //   if (
  //     clickedIndex === undefined ||
  //     clickedIndex < 0 ||
  //     clickedIndex >= seriesData.length
  //   ) {
  //     return;
  //   }

  //   const clickedCity = seriesData[clickedIndex]?.x;
  //   if (!clickedCity) return;

  //   const newSeriesData = cityDistrictsMap[clickedCity] || sanliurfaDistricts;
  //   setSeriesData(newSeriesData);
  //   setClickedOnce(true);
  // };

  const series = [{ data: seriesData }];
  const chartOptions: ApexOptions = {
    chart: {
      type: "treemap",
      toolbar: {
        show: false,
      },
      events: { click: handleCityClick },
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
    tooltip: {
      marker: {
        show: false,
      },
    },
  };

  return (
    <div className="fill-map-wrapper">
      {/* {selectedCity && <h3>Selected: {selectedCity}</h3>} */}
      <Chart
        options={chartOptions}
        series={series}
        type="treemap"
        height={330}
      />
    </div>
  );
};

export default TreeMap;
