import { MagnifierMinusSvg } from "@/assets/icons/magnifier-minuns-svg";
import { Button } from "../../button/button";
import { MagnifierPlusSvg } from "@/assets/icons/magnifier-plus-svg";

interface MapGraphCustomLegendProps {
  setScale: (update: (prevScale: number) => number) => void;
}
const MapGraphCustomLegend = ({ setScale }: MapGraphCustomLegendProps) => {
  const legendItems = [
    { label: "Sorunsuz", color: "#D0D5DD" },
    { label: "Düşük Kesinti Oranı", color: "#B2DDFF" },
    { label: "Yüksek Kesinti Oranı", color: "#2E90FA" },
  ];

  const handleZoom = (zoomIn: boolean) => {
    setScale((prevScale: number) => {
      return zoomIn ? prevScale * 1.2 : prevScale / 1.2;
    });
  };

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
      <div className="map-graph-custom-footer__zoom-wrapper">
        <Button
          onClick={() => handleZoom(true)}
          variant="rounded"
          leftIcon={<MagnifierPlusSvg />}
        ></Button>
        <Button
          onClick={() => handleZoom(false)}
          variant="rounded"
          leftIcon={<MagnifierMinusSvg />}
        ></Button>
      </div>
    </div>
  );
};

export default MapGraphCustomLegend;
