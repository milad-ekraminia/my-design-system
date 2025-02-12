import { ProvinceSvg } from "@/components/pages/dashboard/map-graph/province-svg";
import MapGraphCustomLegend from "@/components/ui/charts/custom-legends/map-graph-custom-legend";
import { useState } from "react";
import { SanliurfaSvg } from "./sanliurfa-map";
import { MapComponentsTypes } from "@/types/components/pages/dashboard";
import { DiyarbakirSvg } from "./diyarbakir-map";
import { MardinSvg } from "./mardin-map";
import { BatmanSvg } from "./batman-map";
import { SiirtSvg } from "./siirt-map";
import { SirnakSvg } from "./sirnak-map";

const DashboardMap = () => {
  const [map, setMap] = useState<string>("province");
  const validMap = map as keyof MapComponentsTypes;

  const mapComponents: MapComponentsTypes = {
    province: <ProvinceSvg setMap={setMap} />,
    sanliurfa: <SanliurfaSvg />,
    diyarbakir: <DiyarbakirSvg />,
    mardin: <MardinSvg />,
    batman: <BatmanSvg />,
    siirt: <SiirtSvg />,
    sirnak: <SirnakSvg />,
  };
  return (
    <div className="dashboard-map">
      <div className="dashboard-map__header">
        <h1>İlgili Bölge Haritası</h1>
        <p>30 dakika önce güncellendi</p>
      </div>
      <div className="dashboard-map__map-container">
        {mapComponents[validMap]}
      </div>
      <MapGraphCustomLegend />
    </div>
  );
};

export default DashboardMap;
