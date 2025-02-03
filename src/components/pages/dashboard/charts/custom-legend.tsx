import "../dashboard.scss";

interface CustomLegendProps {
  series: number[];
  title: string;
}
const CustomLegend = ({ series, title }: CustomLegendProps) => {
  const colors = ["#175CD3", "#FEC84B", "#2E90FA"];
  const labels = ["CRM", "OSOS", "SCADA"];
  return (
    <div className="custom-legend-container">
      <h3>{title}</h3>
      <div className="custom-legend-item-wrapper">
      {series.map((serie, index) => {
        return (
          <div key={serie} className="custom-legend-item">
            <div className="marker">
              <span
                className="custom-legend-marker"
                style={{
                  backgroundColor: colors[index],
                }}
              ></span>
              <span className="custom-legend-label">{labels[index]}</span>
            </div>
            <p className="custom-legend-value">{serie}%</p>
          </div>
        );
      })}
      </div>
    </div>
  );
};

export default CustomLegend;
