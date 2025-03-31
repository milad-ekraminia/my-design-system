import Toggle from "@/components/ui/input/toggle-button/Toggle";
import SideChartContainer from "../side-chart-container";
import DonutChart from "@/components/ui/charts/donut-chart";
import SelectInput from "@/components/ui/input/select-input/select-input";
import { useState } from "react";
import { districts } from "@/helpers/data/dashboard";
import AreaChart from "@/components/ui/charts/area-chart";

const OverviewAside = () => {
  const [isNotification, setIsNotification] = useState<boolean>(false);

  const donutChartSeries = isNotification ? [330, 400, 120] : [100, 30, 20];
  const donutChartStats = isNotification ? [40, 50, 10] : [50, 30, 20];

  const areaChartTitle = isNotification
    ? "Bildirim Kaynak Sistem Sayısı"
    : "Kesinti Kaynak Sistem Oranı";

  const legendTitle = isNotification ? "Bildirim Sayısı" : "Kesinti Sayısı";
  const data = [
    22, 50, 30, 10, 50, 44, 10, 20, 30, 44, 70, 25, 44, 55, 57, 56, 61, 58, 63,
    60, 66, 12, 42, 62, 50,
  ];
  const categories = [
    
    "1",
    "2",
    "3",
    "4",
    "5",
    "6",
    "7",
    "8",
    "9",
    "10",
    "11",
    "12",
    "13",
    "14",
    "15",
    "16",
    "17",
    "18",
    "19",
    "20",
    "21",
    "22",
    "23",
    "24",
    "25",
  ];
  return (
    <>
      <SideChartContainer
        title={areaChartTitle}
        options={
          <Toggle
            hasColorChange={false}
            isOn={isNotification}
            setIsOn={setIsNotification}
          />
        }
      >
        <DonutChart
          series={donutChartSeries}
          stats={donutChartStats}
          title={legendTitle}
        />
      </SideChartContainer>
      <div className="dashboard-aside__line"></div>
      <SideChartContainer
        title="Saatlere Göre Kesinti Sayısı"
        options={
          <SelectInput
            selected={2}
            options={districts}
            placeholder="Diyarbakır"
          />
        }
      >
        <AreaChart data={data} categories={categories} curveType={"smooth"} />
      </SideChartContainer>
    </>
  );
};

export default OverviewAside;
