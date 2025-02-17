import TreeMap from "@/components/ui/charts/tree-map";
import SideChartContainer from "../side-chart-container";
import SelectInput from "@/components/ui/input/select-input/select-input";
import PieChart from "@/components/ui/charts/pie-chart";
import PieChartCustomLegend from "@/components/ui/charts/custom-legends/pie-chart-custom-legend";
import { useState } from "react";

interface NotificationsAsideProps {
  tesisatlı: number;
  tesisatsız: number;
  time: number;
}

const NotificationsAside = ({ data }: { data: NotificationsAsideProps }) => {
  const [selectedPeriod, setSelectedPeriod] = useState<number | undefined>(
    undefined
  );
  const series = [1500, 420];
  const labels = ["Tesisatlı", "Tesisatsız"];
  return (
    <>
      <SideChartContainer
        title="Günlere Göre Kesinti Sayısı"
        desc={`${data.time} dakika önce güncellendi`}
        options={
          <SelectInput
            selectedOption={selectedPeriod}
            setSelectedOption={setSelectedPeriod}
            options={[]}
            placeholder="Oca 10 - Oca 17"
          />
        }
      >
        <TreeMap />
      </SideChartContainer>
      <div className="dashboard-aside__line"></div>
      <SideChartContainer
        title="Saatlere Göre Kesinti Sayısı"
        desc="30 dakika önce güncellendi"
      >
        <PieChart series={series} labels={labels} height={250} />
        <PieChartCustomLegend series={series} labels={labels} />
        <ul className="subs-container">
          <li className="subs-info">
            <p>Dün Aynı Saatte 90</p>
            <span className="percent">10%</span>
          </li>
          <li className="subs-info">
            <p>Dün Aynı Saatte 8</p>
            <span className="percent">12%</span>
          </li>
        </ul>
      </SideChartContainer>
    </>
  );
};

export default NotificationsAside;
