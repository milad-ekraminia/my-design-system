const MapGraphCustomLegend = () => {
  const legendItems = [
    { label: "Sorunsuz", color: "#D0D5DD" },
    { label: "Düşük Kesinti Oranı", color: "#B2DDFF" },
    { label: "Yüksek Kesinti Oranı", color: "#2E90FA" },
  ];

  return (
    <div className="map-graph-custom-footer">
      <ul className="map-graph-custom-footer__legend">
        {legendItems.map(({ label, color }, index) => (
          <li key={index}>
            <span
              className="legend-point"
              style={{ backgroundColor: color }}
            ></span>
            <p>{label}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default MapGraphCustomLegend;
