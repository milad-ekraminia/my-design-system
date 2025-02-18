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
import { districts } from "@/helpers/data/dashboard";

interface DashboardMapProps {
  title: string;
  legendItems: MapGraphCustomLegendItemsProps[];
}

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
  console.log(selectedMap);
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
                selected={1}
                dummySet={setSelectedMap}
                options={districts}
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
