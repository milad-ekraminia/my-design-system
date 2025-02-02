import TreeMap from "@/components/ui/charts/tree-map";
import SideChartContainer from "../side-chart-container";
import SelectInput from "@/components/ui/select-input/select-input";
import PieChart from "@/components/ui/charts/pie-chart";

const NotificationsAside = () => {
  const series = [420, 1500];
  return (
    <>
      <SideChartContainer
        title="Gunlere Göre kesinti Sayısı"
        desc="30 dakika önce güncellendi"
        options={<SelectInput options={[]} placeholder="Oca 10 - Oca 17" />}
      >
        <TreeMap />
      </SideChartContainer>
      <div className="line"></div>
      <SideChartContainer
        title="Saatlere Göre kesinti Sayisı"
        desc="30 dakika önce güncellendi"
      >
        <PieChart
          series={series}
          labels={["Tesisatsız", "Tesisatlı"]}
          height={240}
        />
        <ul className="piechart-legend">
          {series.map((serie, index) => {
            return (
              <li key={serie}>
                <span
                  className="legend-point"
                  style={{
                    backgroundColor: index == 0 ? "#2E90FA" : "#B2DDFF",
                  }}
                ></span>
                <p>{serie}%</p>
              </li>
            );
          })}
        </ul>
        <ul className="subs-container">
          <li className="subs-info">
            <p>Dün Aynı Saatte 8</p>
            <span className="percent">{data.planned}K</span>
          </li>
          <li className="subs-info">
            <p>Dün Aynı Saatte 90</p>
            <span className="percent">{data.unPlanned}K</span>
          </li>
        </ul>
      </SideChartContainer>
    </>
  );
};

export default NotificationsAside;
