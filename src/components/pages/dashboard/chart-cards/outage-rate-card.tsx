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
        </div>
      </div>
      <div className="chart">
        <PieChart series={series} labels={labels} height={169}/>
      </div>
    </div>
  );
};

export default OutageRateCard;
