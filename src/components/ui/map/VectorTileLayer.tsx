import { useEffect, useState } from "react";
import { useMap, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet.vectorgrid";
import { layerStyles } from './VectorTileLayerStyles';

type Props = {
    url: string;
    zIndex?: number;
    visible?: boolean;
    layerName?: string;
};

function patchVectorGridLayer(obj) {
    // Fix error for point data.
    // eg. mouseover does not work without this.
    obj._createLayer_orig = obj._createLayer;
    obj._createLayer = function (feat, pxPerExtent, layerStyle) {
        let layer = this._createLayer_orig(feat, pxPerExtent, layerStyle);
        if (feat.type === 1) {
            layer.getLatLng = null;
        }
        return layer;
    };
    // do this for chaining
    return obj;
}

export const VectorTileLayer: React.FC<Props> = ({ url, zIndex = 1000, visible = true, layerName }) => {
    const map = useMap();
    const [popupData, setPopupData] = useState<null | { latlng: L.LatLng, properties: any, layerName: string }>(null);

    useEffect(() => {
        if (!visible) return;

        const vtStyle = layerName && layerStyles[layerName] ? { [layerName]: layerStyles[layerName] } : {};

        // Create VectorGrid layer as Protobuf
        const vtLayer =
            patchVectorGridLayer(
                (L as any).vectorGrid.protobuf(url, {
                zIndex,
                // vectorTileLayerStyles: {
                //     // update for layers - example for simple styling
                //     ...(layerName && {
                //         [layerName]: {
                //             weight: 2,
                //             color: "#1669bc",
                //             fill: true,
                //             fillColor: "#31abee",
                //             fillOpacity: 0.2,
                //         }
                //     })
                // },
                vectorTileLayerStyles: vtStyle,
                interactive: true,
                tms: true,
                maxNativeZoom: 25,
                maxZoom: 25
            }).on('click', function(e) {
                const feature = e.layer;

                // Show popup for this feature only
                setPopupData({
                    latlng: e.latlng,
                    properties: feature.properties,
                    layerName,
                });
            })
        );

        vtLayer.addTo(map);

        return () => {
            vtLayer.remove();
        };
    }, [url, visible, zIndex, layerName, map]);

    // Render popup if needed
    return (
        <>
            {/* Vector tile layer is not a React component, it's handled by side-effect */}
            {popupData &&
                <Popup position={popupData.latlng} eventHandlers={{ remove: () => setPopupData(null) }}>
                    <div>
                        <h3>{popupData.layerName}</h3>
                        <ul>
                            {popupData.properties &&
                                Object.entries(popupData.properties).map(([key, value]) => (
                                    <li key={key}><strong>{key}:</strong> {String(value)}</li>
                                ))}
                        </ul>
                    </div>
                </Popup>
            }
        </>
    );
};