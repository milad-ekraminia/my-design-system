import Toggle from "@/components/ui/toggle-button/Toggle";
import SideChartContainer from "../side-chart-container";
import DonutChart from "@/components/ui/charts/donut-chart";
import SelectInput from "@/components/ui/select-input/select-input";
import ColumnChart from "@/components/ui/charts/column-chart";
import { useState } from "react";

const OverviewAside = () => {
  const [isBildirim, setIsBildirim] = useState<boolean>(false);

  const donutChartSeries = isBildirim ? [330, 400, 120] : [100, 30, 20];

  const areaChartTitle = isBildirim
    ? "Bildirim Kaynak Sistem Sayısı"
    : "Kesinti Kaynak Sistem Oranı";

  const legendTitle = isBildirim ? "Bildirim Sayısı" : "Kesinti Sayısı";
  return (
    <>
      <SideChartContainer
        title={areaChartTitle}
        desc="30 dakika önce güncellendi"
        options={<Toggle isOn={isBildirim} setIsOn={setIsBildirim} />}
      >
        <DonutChart series={donutChartSeries} title={legendTitle} />
      </SideChartContainer>
      <div className="line"></div>
      <SideChartContainer
        title="Saatlere Göre kesinti Sayısı"
        desc="30 dakika önce güncellendi"
        options={<SelectInput options={[]} placeholder="Diyarbakir" />}
      >
        <ColumnChart />
      </SideChartContainer>
    </>
  );
};

export default OverviewAside;
