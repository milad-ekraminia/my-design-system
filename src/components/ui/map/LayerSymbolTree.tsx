import React from "react";
import { Layer } from "./types";

type Props = {
  layers: Layer[];
  onToggle: (name: string) => void;
};

export const LayerSymbolTree: React.FC<Props> = ({ layers, onToggle }) => (
  <div
    style={{
      position: "absolute",
      top: 10,
      left: 10,
      background: "rgba(255,255,255,0.95)",
      padding: 12,
      borderRadius: 8,
      zIndex: 1000,
      minWidth: 210,
      maxHeight: 500,
      overflowY: "auto",
      boxShadow: "0 2px 6px 0 rgba(0,0,0,.15), 0 1.5px 6px 0 rgba(0,0,0,.15)",
    }}
  >
    <strong>Layers</strong>
    <ul style={{ listStyle: "none", paddingLeft: 0, margin: 0 }}>
      {layers.map((layer) => (
        <li
          key={layer.name}
          style={{ display: "flex", alignItems: "center", marginBottom: 6 }}
        >
          <input
            type="checkbox"
            checked={layer.visible}
            id={`layer-toggle-${layer.name}`}
            onChange={() => onToggle(layer.name)}
            style={{ marginRight: 8 }}
          />
          {layer.legendUrl && (
            <img
              src={layer.legendUrl}
              alt="legend"
              style={{
                width: 24,
                height: 24,
                marginRight: 8,
                objectFit: "contain",
              }}
            />
          )}
          <label htmlFor={`layer-toggle-${layer.name}`}>{layer.label}</label>
        </li>
      ))}
    </ul>
  </div>
);