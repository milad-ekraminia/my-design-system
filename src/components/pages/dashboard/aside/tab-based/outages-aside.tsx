import SelectInput from "@/components/ui/select-input/select-input";
import ColumnChart from "@/components/ui/charts/column-chart";
import AreaChart from "@/components/ui/charts/area-chart";
import SideChartContainer from "../side-chart-container";

const OutagesAside = () => {
  return (
    <>
      <SideChartContainer
        title="Gunlere Göre kesinti Sayısı"
        desc="30 dakika önce güncellendi"
      >
        <AreaChart />
      </SideChartContainer>
      <div className="line"></div>
      <SideChartContainer
        title="Saatlere Göre kesinti Sayisı"
        desc="30 dakika önce güncellendi"
        options={<SelectInput options={[]} placeholder="Diyarbakir" />}
      >
        <ColumnChart />
      </SideChartContainer>
    </>
  );
};

export default OutagesAside;
