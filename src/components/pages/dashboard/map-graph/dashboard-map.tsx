import { ProvinenceSvg } from "@/assets/provinence-svg";
import MapGraphCustomLegend from "@/components/ui/charts/custom-legends/map-graph-custom-legend";

const DashboardMap = () => {
  return (
    <div className="dashboard-map-container">
      <div className="header">
        <h1>İlgili Bölge Haritası</h1>
        <p>30 dakika önce güncellendi</p>
      </div>
      <div><ProvinenceSvg /></div>
      <MapGraphCustomLegend />
    </div>
  );
};

export default DashboardMap;
