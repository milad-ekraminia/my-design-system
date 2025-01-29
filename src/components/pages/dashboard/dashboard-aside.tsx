import "./dashboard.scss";
import ColumnChart from "@/components/ui/charts/column-chart";
import DonutChart from "@/components/ui/charts/donut-chart";
import SideChartContainer from "./charts/side-chart-container";
import SelectInput from "@/components/ui/select-input/select-input";
import Toggle from "@/components/ui/toggle-button/Toggle";
import { useState } from "react";
import TreeMap from "@/components/ui/charts/tree-map";
const DashboardAside = () => {
  const [isBildirim, setIsBildirim] = useState<boolean>(false);
  return (
    <div className="dashboard-aside">
      <SideChartContainer
        title="Kesinti Kaynak Sistem Oranı"
        desc="30 dakika önce güncellendi"
        options={<Toggle isOn={isBildirim} setIsOn={setIsBildirim} />}
      >
        <DonutChart />
      </SideChartContainer>
      <div className="line"></div>
      <SideChartContainer
        title="Saatlere Göre kesinti Sayisı"
        desc="30 dakika önce güncellendi"
        options={<SelectInput options={[]} placeholder="Diyarbakir" />}
      >
        <TreeMap />
      </SideChartContainer>
    </div>
  );
};

export default DashboardAside;
