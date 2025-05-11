import MapGraphCustomLegend from "@/components/ui/charts/custom-legends/map-graph-custom-legend";
import SelectInput from "@/components/ui/input/select-input/select-input";
import { Loader } from "@/components/ui/loader/loader";
import { districts } from "@/helpers/data/dashboard";
import { useTabContext } from "@/providers/dashboard-tabs/tabs-context";
import { DashboardMapProps } from "@/types/components/pages/dashboard";
import { useState } from "react";
import { BatmanSvg } from "./map-svg/batman-map";
import { DiyarbakirSvg } from "./map-svg/diyarbakir-map";
import { MardinSvg } from "./map-svg/mardin-map";
import { ProvinceMap } from "./map-svg/province-map";
import { SanliurfaSvg } from "./map-svg/sanliurfa-map";
import { SiirtSvg } from "./map-svg/siirt-map";
import { SirnakSvg } from "./map-svg/sirnak-map";

const DashboardMap = ({ title, legendItems, isLoading, data }: DashboardMapProps) => {
  const { activeTab } = useTabContext() ?? { activeTab: "overview" };

  const [selectedMap, setSelectedMap] = useState<number | undefined>(1);

  const mapComponents: Record<number, JSX.Element> = {
    1: <SanliurfaSvg data={data?.find(elem => elem.city === "ŞANLIURFA")} />,
    2: <DiyarbakirSvg data={data?.find(elem => elem.city === "DİYARBAKIR")} />,
    3: <MardinSvg data={data?.find(elem => elem.city === "MARDİN")} />,
    4: <BatmanSvg data={data?.find(elem => elem.city === "BATMAN")} />,
    5: <SiirtSvg data={data?.find(elem => elem.city === "SİİRT")} />,
    6: <SirnakSvg data={data?.find(elem => elem.city === "ŞIRNAK")} />,
  };

  console.log("mapComponents : ", data?.find(elem => elem.city === "ŞANLIURFA"))
  return (
    <div className="dashboard-map-container">
      <div className="dashboard-map-container__main">
        <div className="dashboard-map-container__header">
          <div className="dashboard-map-container__subject">
            <h1>{title}</h1>
          </div>
          {
            isLoading ? (
              <Loader />
            ) :
              activeTab !== "overview" && (
                <div className="dashboard-map-container__select">
                  <SelectInput
                    selected={1}
                    dummySet={setSelectedMap}
                    options={districts}
                  />
                </div>
              )}
        </div>
        {
          isLoading ? (
            <Loader />
          ) :
            <>
              {
                activeTab === "overview" ? (
                  <ProvinceMap />
                ) : (
                  mapComponents[selectedMap ?? 1]
                )
              }
            </>}
      </div>
      {
        isLoading ? (
          <Loader />
        ) :
          <MapGraphCustomLegend items={legendItems} />
      }
    </div>
  );
};

export default DashboardMap;
