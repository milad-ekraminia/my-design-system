import TreeMap from "@/components/ui/charts/tree-map";
import DateInput from "@/components/ui/input/date-input/date-input";
import {
  batmanDistricts,
  diyarbakirDistricts,
  mardinDistricts,
  sanliurfaDistricts,
  siirtDistricts,
  sirnakDistricts,
  treeMapProvinces,
} from "@/helpers/data/tree-map";
import { useState } from "react";
import SideChartContainer from "../side-chart-container";
import NotificationsAsidePieChart from "./notifications-aside-pie-chart";

interface TreeMapData {
  x: string;
  y: number;
}

const NotificationsAside = () => {
  const [seriesData, setSeriesData] = useState(treeMapProvinces);
  const [clickedOnce, setClickedOnce] = useState(false);
  const [breadcrumbs, setBreadcrumbs] = useState<string[]>([]);
  const cityDistrictsMap: Record<string, TreeMapData[]> = {
    "Şanlıurfa(2k)": sanliurfaDistricts,
    "Diyarbakır(8k)": diyarbakirDistricts,
    "Mardin(2k)": mardinDistricts,
    "Batman(120)": batmanDistricts,
    "Siirt(100)": siirtDistricts,
    "Şırnak(8k)": sirnakDistricts,
  };

  const handleCityClick = (event: any, chartContext: any, config: any) => {
    if (clickedOnce) return;

    const clickedIndex = config?.dataPointIndex;

    if (
      clickedIndex === undefined ||
      clickedIndex < 0 ||
      clickedIndex >= seriesData.length
    ) {
      return;
    }

    const clickedCity = seriesData[clickedIndex]?.x;
    if (!clickedCity) return;

    const newSeriesData = cityDistrictsMap[clickedCity] || sanliurfaDistricts;
    setSeriesData(newSeriesData);
    setBreadcrumbs((prev) => [...prev, clickedCity]);
    setClickedOnce(true);
  };
  const handleBreadcrumbClick = (index: number) => {
    if (index === -1) {
      setSeriesData(treeMapProvinces);
      setBreadcrumbs([]);
      setClickedOnce(false);
    } else {
      const newBreadcrumbs = breadcrumbs.slice(0, index + 1);
      setSeriesData(cityDistrictsMap[newBreadcrumbs[index]] || seriesData);
      setBreadcrumbs(newBreadcrumbs);
    }
  };
  return (
    <>
      <SideChartContainer
        title="İllere Göre Bildirim"
        options={<DateInput dateFormat="MMMM dd" onChange={() => { }} range />}
        showBreadCrumb={true}
        handleBreadcrumbClick={handleBreadcrumbClick}
        breadcrumbs={breadcrumbs}
      >
        <TreeMap handleCityClick={handleCityClick} seriesData={seriesData} />
      </SideChartContainer>
      <div className="dashboard-aside__line"></div>
      <NotificationsAsidePieChart />
    </>
  );
};

export default NotificationsAside;
