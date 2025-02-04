import PieChartCustomLegend from "@/components/ui/charts/custom-legends/pie-chart-custom-legend";
import PieChart from "@/components/ui/charts/pie-chart";

interface OutageRateCardProps {
  planned: number;
  unPlanned: number;
  time: number;
}

const OutageRateCard = ({ data }: { data: OutageRateCardProps }) => {
  const series = [22, 78];
  const labels = ["Planli", "Plansiz"];
  return (
    <div className="outage-rate-card">
      <div className="content">
        <div className="header">
          <h1>Enerjisiz Abone Sayısı</h1>
          <p>{data.time} dakika önce güncellendi</p>
        </div>
        <div className="extra-info">
          <PieChartCustomLegend series={series} hasPercent={true} />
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
        </div>
      </div>
      <div className="chart">
        <PieChart series={series} labels={labels} height={169} />
      </div>
    </div>
  );
};

export default OutageRateCard;
