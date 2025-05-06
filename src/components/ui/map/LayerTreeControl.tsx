import React from "react";
import { useMap } from "react-leaflet";
import { Layer } from "./types";
import { LayerSymbolTree } from "./LayerSymbolTree";

type Props = {
  layers: Layer[];
  onToggle: (name: string) => void;
};

export const LayerTreeControl: React.FC<Props> = (props) => {
  useMap(); // Ensures this is always in the MapContainer context
  return <LayerSymbolTree {...props} />;
};