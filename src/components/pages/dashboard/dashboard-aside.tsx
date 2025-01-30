import "./dashboard.scss";
import ColumnChart from "@/components/ui/charts/column-chart";
import DonutChart from "@/components/ui/charts/donut-chart";
import SideChartContainer from "./charts/side-chart-container";
import SelectInput from "@/components/ui/select-input/select-input";
import Toggle from "@/components/ui/toggle-button/Toggle";
import { useState } from "react";
import TreeMap from "@/components/ui/charts/tree-map";
import AreaChart from "@/components/ui/charts/area-chart";
const DashboardAside = () => {
  const [isBildirim, setIsBildirim] = useState<boolean>(false);

  const donutChartSeries = isBildirim ? [330, 400, 120] : [100, 30, 20];

  const areaChartTitle = isBildirim
    ? "Bildirim Kaynak Sistem Sayisi"
    : "Kesinti Kaynak Sistem Oranı";
  return (
    <div className="dashboard-aside">
      <SideChartContainer
        title={areaChartTitle}
        desc="30 dakika önce güncellendi"
        options={<Toggle isOn={isBildirim} setIsOn={setIsBildirim} />}
      >
        <DonutChart series={donutChartSeries} />
      </SideChartContainer>
      <div className="line"></div>
      <SideChartContainer
        title="Saatlere Göre kesinti Sayisı"
        desc="30 dakika önce güncellendi"
        options={<SelectInput options={[]} placeholder="Diyarbakir" />}
      >
        <ColumnChart />
      </SideChartContainer>
    </div>
  );
};

export default DashboardAside;
