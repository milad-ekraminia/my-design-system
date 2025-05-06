import React from "react";
import { MapContainer, TileLayer, WMSTileLayer } from "react-leaflet";
import { useLayerTree } from "./useLayerTree";
import { LayerTreeControl } from "./LayerTreeControl";
import { GetFeatureInfoPopup } from "./GetFeatureInfoPopup";
import "leaflet/dist/leaflet.css";
import "./map.scss";

const WMS_BASE_URL = import.meta.env.VITE_GEOSERVER_WMS_BASE_URL;

const LAYER_NAMES = [
  "soms_dicle_gis:city",
  "soms_dicle_gis:station",
  "soms_dicle_gis:switchgear",
  "soms_dicle_gis:transformer",
  "soms_dicle_gis:separator",
  "soms_dicle_gis:circuitbreaker",
  "soms_dicle_gis:hv_lines",
  "soms_dicle_gis:lv_lines",
  "soms_dicle_gis:pole",
  "soms_dicle_gis:distribution_box",
  "soms_dicle_gis:rekortman",
  "soms_dicle_gis:lv_breaker",
];

const LAYER_LABELS = LAYER_NAMES.map((l) => l.split(":")[1]);

export const OutageMap: React.FC = () => {
  const [layerTree, toggleLayer] = useLayerTree(LAYER_NAMES, LAYER_LABELS);
  const visibleLayers = layerTree.filter((l) => l.visible).map((l) => l.name);
  const position: [number, number] = [37.7, 40.5];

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
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution="&copy; OpenStreetMap contributors"
        maxZoom={25}
      />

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
          />
        ))}

      <GetFeatureInfoPopup wmsUrl={WMS_BASE_URL} layers={visibleLayers} />
      <LayerTreeControl layers={layerTree} onToggle={toggleLayer} />
    </MapContainer>
  );
};
