const MapGraphCustomLegend = () => {
  const labels: string[] = [
    "Sorunsuz",
    "Düşük Kesinti Oranı",
    "Yüksek Kesinti Oranı",
  ];
  const colors: string[] = ["#D0D5DD", "#B2DDFF", "#2E90FA"];
  return (
    <ul className="map-graph-custom-legend">
      {labels.map((item, index) => {
        return (
          <li key={item}>
            <span
              className="legend-point"
              style={{
                backgroundColor: colors[index],
              }}
            ></span>
            <p>{item}</p>
          </li>
        );
      })}
    </ul>
  );
};

export default MapGraphCustomLegend;
