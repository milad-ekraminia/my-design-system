import TreeMap from "@/components/ui/charts/tree-map";
import SideChartContainer from "../side-chart-container";
import SelectInput from "@/components/ui/input/select-input/select-input";
import PieChart from "@/components/ui/charts/pie-chart";

interface NotificationsAsideProps {
  tesisatlı: number;
  tesisatsız: number;
  time: number;
}

const NotificationsAside = ({ data }: { data: NotificationsAsideProps }) => {
  const series = [1500, 420];
  const labels = ["Tesisatlı", "Tesisatsız"];
  const percentegates = [65, 35];

  return (
    <>
      <SideChartContainer
        title="İllere Göre Bildirim"
        desc={`${data.time} dakika önce güncellendi`}
        options={<SelectInput options={[]} placeholder="Oca 10 - Oca 17" />}
      >
        <TreeMap />
      </SideChartContainer>
      <div className="dashboard-aside__line"></div>
      <SideChartContainer
        title="Tesisatlı Bildirim Oranı"
        desc="30 dakika önce güncellendi"
      >
        <PieChart series={percentegates} labels={labels} height={220} />
        <ul className="subs-container">
          <li className="subs-info">
            <div className="legends">
              <div className="">
                <span
                  className="legend-point"
                  style={{
                    backgroundColor: "#2E90FA",
                  }}
                ></span>
                <span className="legend-label">{labels[0]}</span>
              </div>
              <p className="stat">{series[0]}</p>
            </div>
            <div className="info">
              <p>Dün Aynı Saatte 90</p>
              <span className="percent">{percentegates[0]}%</span>
            </div>
          </li>
          <li className="subs-info">
            <div className="legends">
              <div>
                <span
                  className="legend-point"
                  style={{
                    backgroundColor: "#B2DDFF",
                  }}
                ></span>
                <span className="legend-label">{labels[1]}</span>
              </div>
              <p className="stat">{series[1]}</p>
            </div>
            <div className="info">
              <p>Dün Aynı Saatte 8</p>
              <span className="percent">{percentegates[1]}%</span>
            </div>
          </li>
        </ul>
      </SideChartContainer>
    </>
  );
};

export default NotificationsAside;
