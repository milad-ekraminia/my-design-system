import { DotSvg } from "@/assets/icons/dot-svg";

const MapTooltip = ({ data }) => {
  return (
    <div
      className="map-tooltip"
      style={{ left: data.x - 150, top: data.y - 340 }}
    >
      <h3>{data.text}</h3>
      <ul className="map-tooltip__info">
        <li className="item">
          <span className="title">Aktif Kesinti:</span>
          <div className="active">
            <DotSvg />
            <span>asd</span>
          </div>
        </li>
        <li className="item">
          <span className="title">Toplam Bildirim:</span>
          <span></span>
        </li>
        <li className="item">
          <span className="title">Plansız Kesinti:</span>
          <span></span>
        </li>
        <li className="item">
          <span className="title">Planlı Kesinti:</span>
          <span></span>
        </li>
      </ul>
    </div>
  );
};

export default MapTooltip;
