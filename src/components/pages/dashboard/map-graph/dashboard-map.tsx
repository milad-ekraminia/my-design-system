import MapGraphCustomLegend from "@/components/ui/charts/custom-legends/map-graph-custom-legend";
import SelectInput from "@/components/ui/input/select-input/select-input";
import { Loader } from "@/components/ui/loader/loader";
import { districts } from "@/helpers/data/dashboard";
import { useTabContext } from "@/providers/dashboard-tabs/tabs-context";
import { DashboardMapProps } from "@/types/components/pages/dashboard";
import React, { Suspense, useState } from "react";

const BatmanSvg = React.lazy(() =>
  import("./map-svg/batman-map").then((m) => ({ default: m.BatmanSvg }))
);
const DiyarbakirSvg = React.lazy(() =>
  import("./map-svg/diyarbakir-map").then((m) => ({ default: m.DiyarbakirSvg }))
);
// ... repeat for other SVG components
const MardinSvg = React.lazy(() =>
  import("./map-svg/mardin-map").then((m) => ({ default: m.MardinSvg }))
);
const ProvinceMap = React.lazy(() =>
  import("./map-svg/province-map").then((m) => ({ default: m.ProvinceMap }))
);
const SanliurfaSvg = React.lazy(() =>
  import("./map-svg/sanliurfa-map").then((m) => ({ default: m.SanliurfaSvg }))
);
const SiirtSvg = React.lazy(() =>
  import("./map-svg/siirt-map").then((m) => ({ default: m.SiirtSvg }))
);
const SirnakSvg = React.lazy(() =>
  import("./map-svg/sirnak-map").then((m) => ({ default: m.SirnakSvg }))
);

const DashboardMap = ({
  title,
  legendItems,
  isLoading,
  data,
}: DashboardMapProps) => {
  const { activeTab } = useTabContext() ?? { activeTab: "overview" };

  const [selectedMap, setSelectedMap] = useState<any>(1);
  const cityNames: Record<number, string> = {
    1: "ŞANLIURFA",
    2: "DİYARBAKIR",
    3: "MARDİN",
    4: "BATMAN",
    5: "SİİRT",
    6: "ŞIRNAK",
  };
  const mapComponents: Record<number, React.FC<{ data?: any }>> = {
    1: SanliurfaSvg,
    2: DiyarbakirSvg,
    3: MardinSvg,
    4: BatmanSvg,
    5: SiirtSvg,
    6: SirnakSvg,
  };
  const SelectedMapComponent = mapComponents[selectedMap ?? 1];
  return (
    <div className="dashboard-map-container">
      <div className="dashboard-map-container__main">
        <div className="dashboard-map-container__header">
          <div className="dashboard-map-container__subject">
            <h1>{title}</h1>
          </div>
          {isLoading ? (
            <Loader />
          ) : (
            activeTab !== "overview" && (
              <div className="dashboard-map-container__select">
                <SelectInput
                  selected={1}
                  dummySet={setSelectedMap}
                  options={districts}
                />
              </div>
            )
          )}
        </div>
        {isLoading ? (
          <Loader />
        ) : (
          <Suspense fallback={<Loader />}>
            {activeTab === "overview" ? (
              <ProvinceMap />
            ) : (
              <SelectedMapComponent
                data={data?.find(
                  (elem) => elem.city === cityNames[selectedMap ?? 1]
                )}
              />
            )}
          </Suspense>
        )}
      </div>
      {isLoading ? <Loader /> : <MapGraphCustomLegend items={legendItems} />}
    </div>
  );
};

export default DashboardMap;
