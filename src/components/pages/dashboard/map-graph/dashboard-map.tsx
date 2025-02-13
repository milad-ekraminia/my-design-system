import { ProvinceSvg } from "@/components/pages/dashboard/map-graph/map-svg/province-svg";
import MapGraphCustomLegend from "@/components/ui/charts/custom-legends/map-graph-custom-legend";
import { useState } from "react";
import { SanliurfaSvg } from "./map-svg/sanliurfa-map";
import { MapComponentsTypes } from "@/types/components/pages/dashboard";
import { DiyarbakirSvg } from "./map-svg/diyarbakir-map";
import { MardinSvg } from "./map-svg/mardin-map";
import { BatmanSvg } from "./map-svg/batman-map";
import { SiirtSvg } from "./map-svg/siirt-map";
import { SirnakSvg } from "./map-svg/sirnak-map";

const DashboardMap = () => {
  const [map, setMap] = useState<string>("province");
  const [scale, setScale] = useState(1);
  const validMap = map as keyof MapComponentsTypes;

  const mapComponents: MapComponentsTypes = {
    province: <ProvinceSvg scale={scale} setScale={setScale} setMap={setMap} />,
    sanliurfa: <SanliurfaSvg />,
    diyarbakir: <DiyarbakirSvg />,
    mardin: <MardinSvg />,
    batman: <BatmanSvg />,
    siirt: <SiirtSvg />,
    sirnak: <SirnakSvg />,
  };

  return (
    <div className="dashboard-map">
      <div className="dashboard-map__main">
        <div className="dashboard-map__main__header">
          <h1>İlgili Bölge Haritası</h1>
          <p>30 dakika önce güncellendi</p>
        </div>
        {mapComponents[validMap]}
      </div>
      <MapGraphCustomLegend setScale={setScale} />
    </div>
  );
};

export default DashboardMap;
