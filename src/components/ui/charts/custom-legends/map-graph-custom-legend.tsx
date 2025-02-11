const MapGraphCustomLegend = () => {
  const legendItems = [
    { label: "Sorunsuz", color: "#D0D5DD" },
    { label: "Düşük Kesinti Oranı", color: "#B2DDFF" },
    { label: "Yüksek Kesinti Oranı", color: "#2E90FA" },
  ];

  return (
    <ul className="map-graph-custom-legend">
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
  );
};

export default MapGraphCustomLegend;
