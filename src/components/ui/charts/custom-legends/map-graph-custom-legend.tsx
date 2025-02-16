import { MapGraphCustomLegendItemsProps } from "@/types/components/pages/dashboard";

const MapGraphCustomLegend = ({
  items,
}: {
  items: MapGraphCustomLegendItemsProps[];
}) => {
  return (
    <div className="map-graph-custom-footer">
      <ul className="map-graph-custom-footer__legend">
        {items.map(({ label, color }, index) => (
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
