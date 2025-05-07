import PieChart from "@/components/ui/charts/pie-chart";
import { Loader } from "@/components/ui/loader/loader";
import { calculateChange, calculatePortion } from "@/helpers/calculateChange";
import { usePlumbedNotificationRate } from "@/hooks/dashboard";
import SideChartContainer from "../side-chart-container";

const NotificationsAsidePieChart = () => {
  const labels = ["Tesisatlı", "Tesisatsız"];

  const { data, isLoading } = usePlumbedNotificationRate();

  const withInstallationPercent = calculatePortion(Number(data?.withInstallation), Number(data?.totalCount));
  const withInstallationChangePercent = calculateChange(Number(data?.withInstallation), Number(data?.totalCount))?.percentageChange; // TODO add prev data
  const withoutInstallationPercent = calculatePortion(Number(data?.withoutInstallation), Number(data?.totalCount));
  const withoutInstallationChangePercent = calculateChange(Number(data?.withoutInstallation), Number(data?.totalCount))?.percentageChange; // TODO add prev data

  return (
    <SideChartContainer title="Tesisatlı Bildirim Oranı">
      {
        isLoading ? <Loader /> :
          <>
            <PieChart series={[withInstallationPercent, withoutInstallationPercent]} labels={labels} height={220} />
            <ul className="subs-container">
              <li className="subs-info">
                <div className="legends">
                  <div>
                    <span
                      className="legend-point"
                      style={{
                        backgroundColor: "#2E90FA",
                      }}
                    ></span>
                    <span className="legend-label">{labels[0]}</span>
                  </div>
                  <p className="stat">{data?.withInstallation ?? 0}</p>
                </div>
                <div className="info">
                  <p>Dün Aynı Saatte 90</p>
                  {/* TODO add prev data */}
                  <span className="percent">{withInstallationChangePercent ?? 0}%</span>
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
                  <p className="stat">{data?.withoutInstallation ?? 0}</p>
                </div>
                <div className="info">
                  <p>Dün Aynı Saatte 8</p> 
                  {/* TODO add prev data */}
                  <span className="percent">{withoutInstallationChangePercent ?? 0}%</span>
                </div>
              </li>
            </ul>
          </>
      }
    </SideChartContainer>
  );
};

export default NotificationsAsidePieChart;
