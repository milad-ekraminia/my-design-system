import SelectInput from "@/components/ui/input/select-input/select-input";
import ColumnChart from "@/components/ui/charts/column-chart";
import AreaChart from "@/components/ui/charts/area-chart";
import SideChartContainer from "../side-chart-container";
import { useState } from "react";

const OutagesAside = () => {
  const [selectedCity, setSelectedCity] = useState<number | undefined>(
    undefined
  );
  const [selectedPeriod, setSelectedPeriod] = useState<number | undefined>(
    undefined
  );
  return (
    <>
      <SideChartContainer
        title="Günlere Göre Kesinti Sayısı"
        desc="30 dakika önce güncellendi"
        options={
          <SelectInput
            selectedOption={selectedPeriod}
            setSelectedOption={setSelectedPeriod}
            options={[]}
            placeholder="Kas 10 - Kas 17"
          />
        }
      >
        <AreaChart />
      </SideChartContainer>
      <div className="dashboard-aside__line"></div>
      <SideChartContainer
        title="Saatlere Göre Kesinti Sayısı"
        desc="30 dakika önce güncellendi"
        options={
          <SelectInput
            selectedOption={selectedCity}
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

export default OutagesAside;
