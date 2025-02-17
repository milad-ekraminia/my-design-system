import Toggle from "@/components/ui/input/toggle-button/Toggle";
import SideChartContainer from "../side-chart-container";
import DonutChart from "@/components/ui/charts/donut-chart";
import SelectInput from "@/components/ui/input/select-input/select-input";
import ColumnChart from "@/components/ui/charts/column-chart";
import { useState } from "react";

const OverviewAside = () => {
  const [isNotification, setIsNotification] = useState<boolean>(false);
  const [SelectedCity, setSelectedCity] = useState<number | undefined>(
    undefined
  );

  const donutChartSeries = isNotification ? [330, 400, 120] : [100, 30, 20];

  const areaChartTitle = isNotification
    ? "Bildirim Kaynak Sistem Sayısı"
    : "Kesinti Kaynak Sistem Oranı";

  const legendTitle = isNotification ? "Bildirim Sayısı" : "Kesinti Sayısı";
  return (
    <>
      <SideChartContainer
        title={areaChartTitle}
        desc="30 dakika önce güncellendi"
        options={<Toggle isOn={isNotification} setIsOn={setIsNotification} />}
      >
        <DonutChart series={donutChartSeries} title={legendTitle} />
      </SideChartContainer>
      <div className="dashboard-aside__line"></div>
      <SideChartContainer
        title="Saatlere Göre Kesinti Sayısı"
        desc="30 dakika önce güncellendi"
        options={
          <SelectInput
            selectedOption={SelectedCity}
            setSelectedOption={setSelectedCity}
            options={[]}
            placeholder="Diyarbakır"
          />
        }
      >
        <ColumnChart />
      </SideChartContainer>
    </>
  );
};

export default OverviewAside;
