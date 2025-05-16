import React, {useEffect, useState} from "react";
import { MapContainer, TileLayer, WMSTileLayer } from "react-leaflet";
import { useLayerTree } from "./useLayerTree";
import { LayerTreeControl } from "./LayerTreeControl";
import { GetFeatureInfoPopup } from "./GetFeatureInfoPopup";
import { TileBaseLayer } from "./types";
import "leaflet/dist/leaflet.css";
import "./map.scss";
import { SearchBox } from "./SearchBox";
import "./SearchBox.scss";

const WMS_BASE_URL = import.meta.env.VITE_GEOSERVER_WMS_BASE_URL;

const LAYER_NAMES = [
  "soms_dicle_gis_ws:lv_breaker",
  "soms_dicle_gis_ws:rekortman",
  "soms_dicle_gis_ws:distribution_box",
  "soms_dicle_gis_ws:pole",
  "soms_dicle_gis_ws:lv_lines",
  "soms_dicle_gis_ws:hv_lines",
  "soms_dicle_gis_ws:circuitbreaker",
  "soms_dicle_gis_ws:separator",
  "soms_dicle_gis_ws:transformer",
  "soms_dicle_gis_ws:switchgear",
  "soms_dicle_gis_ws:station",
  "soms_dicle_gis_ws:city"
];

const BASE_LAYERS: TileBaseLayer[] = [
  {
    id: "osm",
    label: "OpenStreetMap",
    url: "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
    previewUrl: "https://tile.openstreetmap.org/12/2048/1364.png"
  },
  {
    id: "esri",
    label: "ESRI World Imagery",
    url: "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
    previewUrl: "https://services.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/12/1280/3054"
  }
];

const LAYER_LABELS = LAYER_NAMES.map((l) => l.split(":")[1]);

export const OutageMap: React.FC = () => {
  const [layerTree, toggleLayer] = useLayerTree(LAYER_NAMES, LAYER_LABELS);
  const visibleLayers = layerTree.filter((l) => l.visible).map((l) => l.name);
  const position: [number, number] = [37.7, 40.5];

  const [baseLayerId, setBaseLayerId] = useState<string>(BASE_LAYERS[0].id);
  const selectedBase = BASE_LAYERS.find(bl => bl.id === baseLayerId)!;

  return (
    <MapContainer
      center={position}
      zoom={8}
      maxZoom={25}
      style={{
        height: "100%",
        width: "100%",
        gridColumn: "span 12",
        borderRadius: "4px",
      }}
    >
      <SearchBox />

      {selectedBase && (
          <TileLayer
              key={selectedBase.id}
              url={selectedBase.url}
              attribution={selectedBase.label}
          />
      )}

      {layerTree
        .filter((layer) => layer.visible)
        .map((layer) => (
          <WMSTileLayer
            key={layer.name}
            url={WMS_BASE_URL}
            layers={layer.name}
            format="image/png"
            transparent={true}
            version="1.1.1"
            maxZoom={25}
            zIndex={layer.zIndex}
          />
        ))}

      <GetFeatureInfoPopup wmsUrl={WMS_BASE_URL} layers={visibleLayers} />

      <LayerTreeControl
          baseLayers={BASE_LAYERS}
          baseLayerId={baseLayerId}
          onBaseLayerChange={setBaseLayerId}
          layers={layerTree}
          onToggle={toggleLayer}
      />
    </MapContainer>
  );
};