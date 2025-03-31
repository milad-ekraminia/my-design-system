import PieChart from "@/components/ui/charts/pie-chart";
import { useTabContext } from "@/providers/dashboard-tabs/tabs-context";

interface OutageRateCardProps {
  planned: number;
  unPlanned: number;
  time: number;
}

const OutageRateCard = ({ data }: { data: OutageRateCardProps }) => {
  const series = [20, 200];
  const labels = ["Planlı", "Plansız"];
  const percentegates = [22, 78];
    const context = useTabContext();
    const cardText = [
      "Dün Aynı Zamanda",
      "Geçen Ay Aynı Zamanda",
      "Geçen Yıl Aynı Zamanda",
    ];
  return (
    <div className="outage-rate-card">
      <div className="content">
        <div className="header">
          <h1>Planlı Kesinti Oranı</h1>
        </div>
        <div className="extra-info">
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
                <p>
                  {" "}
                  {context && context?.activePeriod
                    ? cardText[context?.activePeriod - 1]
                    : "Dün Aynı Zamanda"}{" "}
                  8
                </p>
                <span className="percent">{data.planned}%</span>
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
                <p>
                  {" "}
                  {context && context?.activePeriod
                    ? cardText[context?.activePeriod - 1]
                    : "Dün Aynı Zamanda"}{" "}
                  90
                </p>
                <span className="percent">{data.unPlanned}%</span>
              </div>
            </li>
          </ul>
        </div>
      </div>
      <div className="chart">
        <PieChart series={percentegates} labels={labels} height={169} />
      </div>
    </div>
  );
};

export default OutageRateCard;
