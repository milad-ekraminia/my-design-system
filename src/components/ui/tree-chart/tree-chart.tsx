import "./tree-chart.scss";
import Tree, { Orientation } from "react-d3-tree";
import { getClassNames } from "@/helpers/get-class-names";
import { useRef, useState } from "react";
import { Button } from "../button/button";
import FullScreenSvg from "@/assets/icons/full-screen-svg";
import RotateSvg from "@/assets/icons/rotate-svg";
import CircledArrowTopSvg from "@/assets/icons/circled-arrow-top-svg";
import { orgChart } from "@/helpers/data/tree-map";
import { ZapSvg } from "@/assets/icons/zap-svg";
import {
  energyColors,
  getDynamicPathClass,
  PowerIconCreator,
  stationTypeColors,
  transformTreeData,
} from "@/helpers/tree-utils";
import { ChevronDownSvg } from "@/assets/icons/chevron-down-svg";

const renderForeignObjectNode = ({
  nodeDatum,
  toggleNode,
  foreignObjectProps,
  orientation,
}: {
  nodeDatum: any;
  toggleNode: () => void;
  foreignObjectProps: any;
  orientation: Orientation;
}) => (
  <g>
    <foreignObject {...foreignObjectProps}>
      <button
        className={getClassNames("tree__node-box", [
          [nodeDatum?.feedingTypeString === "AG", "ag"],
        ])}
      >
        <div className="node-item">
          <span
            className={`${getClassNames("node-icon-name", [
              [nodeDatum?.feedingTypeString === "AG", "secondary"],
            ])} node-icon`}
            title={
              nodeDatum.feedingTypeString == "OG"
                ? "Orta Gerilim"
                : "Alçak Gerilim"
            }
          >
            {nodeDatum?.feedingTypeString}
          </span>
          <h3 className="node-title" title={nodeDatum.name}>
            {nodeDatum.name}
          </h3>
        </div>
        <div className="node-item">
          <span
            className="node-icon"
            style={{
              backgroundColor: stationTypeColors(nodeDatum.stationType),
            }}
          ></span>
          <h3 className="node-secondary-title" title={nodeDatum?.stationType}>
            {nodeDatum?.stationType}
          </h3>
        </div>
        <div className="node-item">
          <span
            className="node-icon"
            style={{
              background: PowerIconCreator(energyColors(nodeDatum)),
            }}
          >
            <ZapSvg fill="white" stroke="white" />
          </span>
          <h3 className="node-secondary-title">{energyColors(nodeDatum)}</h3>
        </div>
        <div className="node-footer">
          {nodeDatum.monitoringSystemInfoList?.monitoringSystemInfoDetails.map(
            (item: any) => (
              <span
                className="node-footer-item"
                title={item.monitoringSystemName}
                key={item.monitoringSystemPrefix}
              >
                {item.monitoringSystemPrefix}
              </span>
            )
          )}
        </div>
        {nodeDatum?.children?.length > 0 && (
          <div
            className={`node-arrow ${
              orientation === "horizontal"
                ? "node-arrow-right"
                : "node-arrow-bottom"
            }`}
            onClick={toggleNode}
          >
            <ChevronDownSvg />
          </div>
        )}
      </button>
    </foreignObject>
  </g>
);

interface TreeChartProps {
  title: string;
  modalSizeHanlder: () => void;
  showZoom?: boolean;
}
const TreeChart = ({
  title,
  modalSizeHanlder,
  showZoom = true,
}: TreeChartProps) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [translate] = useState({ x: 696, y: 200 });
  const [orientation, setOrientation] = useState<Orientation>("vertical");
  const [zoomLevel, setZoomLevel] = useState(0.7);
  const [initialDepth, setInitialDepth] = useState(100);

  const [dataKey, setDataKey] = useState("false");

  const nodeSize = { x: 260, y: 200 };
  const foreignObjectProps = {
    width: nodeSize.x,
    height: nodeSize.y,
    x: -90,
    y: -60,
  };

  const rotateHandler = () => {
    setOrientation(
      (prev) => (prev === "vertical" ? "horizontal" : "vertical") as Orientation
    );
  };
  const handleZoomIn = () => setZoomLevel((prev) => Math.min(prev + 0.5, 2));
  const handleZoomOut = () => setZoomLevel((prev) => Math.max(prev - 0.5, 0.2));

  return (
    <div className="tree" ref={containerRef}>
      <div className="tree__header">
        <h3 className="tree__header-title">{title}</h3>
        <div className="tree__header-actions">
          <Button
            variant="secondary"
            leftIcon={<CircledArrowTopSvg />}
            onClick={() => {
              setInitialDepth(0);
              setDataKey((prev) => (prev === "false" ? "true" : "false"));
            }}
          >
            <span>Bir Üste Çık</span>
          </Button>
          <Button
            variant="secondary"
            leftIcon={<RotateSvg />}
            onClick={rotateHandler}
          >
            <span>Yatay Göster</span>
          </Button>
          <Button
            variant="secondary"
            leftIcon={<FullScreenSvg />}
            onClick={modalSizeHanlder}
          >
            <span>Tam Ekran</span>
          </Button>
        </div>
      </div>

      <Tree
        zoom={zoomLevel}
        zoomable={true}
        key={dataKey}
        data={transformTreeData(orgChart) as any}
        translate={translate}
        nodeSize={nodeSize}
        renderCustomNodeElement={(rd3tProps) =>
          renderForeignObjectNode({
            ...rd3tProps,
            foreignObjectProps,
            orientation,
          })
        }
        orientation={orientation}
        pathFunc={"diagonal"}
        pathClassFunc={getDynamicPathClass}
        initialDepth={dataKey === "false" ? initialDepth : 0}
        dataKey={dataKey}
      />
      {showZoom ? (
        <div className="tree__zoom-icons">
          <Button variant="secondary" onClick={handleZoomIn}>
            +
          </Button>
          <Button variant="secondary" onClick={handleZoomOut}>
            -
          </Button>
        </div>
      ) : null}
    </div>
  );
};

export default TreeChart;
