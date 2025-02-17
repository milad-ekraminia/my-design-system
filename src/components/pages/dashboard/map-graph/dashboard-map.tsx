import MapGraphCustomLegend from "@/components/ui/charts/custom-legends/map-graph-custom-legend";
import SelectInput from "@/components/ui/input/select-input/select-input";
import { useState } from "react";
import { SanliurfaSvg } from "./map-svg/sanliurfa-map";
import { MardinSvg } from "./map-svg/mardin-map";
import { BatmanSvg } from "./map-svg/batman-map";
import { SiirtSvg } from "./map-svg/siirt-map";
import { SirnakSvg } from "./map-svg/sirnak-map";
import { DiyarbakirSvg } from "./map-svg/diyarbakir-map";
import { ProvinceMap } from "./map-svg/province-map";
import { MapGraphCustomLegendItemsProps } from "@/types/components/pages/dashboard";
import { useTabContext } from "@/providers/dashboard-tabs/tabs-context";

interface DashboardMapProps {
  title: string;
  legendItems: MapGraphCustomLegendItemsProps[];
}

const options = [
  { displayName: "Sanliurfa", value: 1, id: 1 },
  { displayName: "Diyarbakır", value: 2, id: 2 },
  { displayName: "Mardin", value: 3, id: 3 },
  { displayName: "Batman", value: 4, id: 4 },
  { displayName: "Siirt", value: 5, id: 5 },
  { displayName: "Sirnak", value: 6, id: 6 },
];

const mapComponents: Record<number, JSX.Element> = {
  1: <SanliurfaSvg />,
  2: <DiyarbakirSvg />,
  3: <MardinSvg />,
  4: <BatmanSvg />,
  5: <SiirtSvg />,
  6: <SirnakSvg />,
};

const DashboardMap = ({ title, legendItems }: DashboardMapProps) => {
  const { activeTab } = useTabContext() ?? { activeTab: "overview" };

  const [selectedMap, setSelectedMap] = useState<number | undefined>(1);
console.log(selectedMap)
  return (
    <div className="dashboard-map-container">
      <div className="dashboard-map-container__main">
        <div className="dashboard-map-container__header">
          <div className="dashboard-map-container__subject">
            <h1>{title}</h1>
            <p>30 dakika önce güncellendi</p>
          </div>
          {activeTab !== "overview" && (
            <div className="dashboard-map-container__select">
              <SelectInput
                // selected={selectedMap}
                dummySet={setSelectedMap}
                options={options}
                placeholder="Diyarbakır"
              />
            </div>
          )}
        </div>
        {activeTab === "overview" ? (
          <ProvinceMap />
        ) : (
          mapComponents[selectedMap ?? 1]
        )}
      </div>
      <MapGraphCustomLegend items={legendItems} />
    </div>
  );
};

export default DashboardMap;
