import "./tree-chart.scss";
import Tree, { Orientation, TreeLinkDatum, TreeNodeDatum } from "react-d3-tree";
import { getClassNames } from "@/helpers/get-class-names";
import {  useRef, useState } from "react";
import { Button } from "../button/button";
import FullScreenSvg from "@/assets/icons/full-screen-svg";
import RotateSvg from "@/assets/icons/rotate-svg";
import CircledArrowTopSvg from "@/assets/icons/circled-arrow-top-svg";
import { orgChart } from "@/helpers/data/tree-map";
import { ZapSvg } from "@/assets/icons/zap-svg";
import { ZapOffSvg } from "@/assets/icons/zap-off-svg";

interface CustomTreeNodeDatum extends TreeNodeDatum {
  typeName?: string;
  type?: string;
  attributes?: {
    energyType?: "on" | "off" | "pending";
  };
}

const renderEnergyStatus = (nodeDatum: CustomTreeNodeDatum) => {
  let energyTypeTitle = "Etkilenen Nokta";
  let iconType = "zap";
  let strokeColor = "#F79009";
  let iconBg = "#FEF0C7";
  if (nodeDatum?.type === "main") {
    if (nodeDatum?.attributes?.energyType === "pending") {
      energyTypeTitle = "Enerji Var";
    } else {
      energyTypeTitle = "Ana Kesinti";
    }
    if (nodeDatum?.attributes?.energyType === "pending") {
      iconType = "zap-off";
      strokeColor = "#079455";
      iconBg = "#DCFAE6";
    } else {
      iconType = "zap-off";
      strokeColor = "#D92D20";
      iconBg = "#FEE4E2";
    }
  } else if (nodeDatum?.attributes?.energyType === "off") {
    iconType = "zap-off";
  }

  return (
    <>
      <div className="node-item">
        <span className="node-icon" style={{ background: iconBg }}>
          {iconType === "zap" ? (
            <ZapSvg fill="none" stroke={strokeColor} />
          ) : (
            <ZapOffSvg fill="none" stroke={strokeColor} />
          )}
        </span>
        <h3 className="node-secondary-title">{energyTypeTitle}</h3>
      </div>
      <div className="node-footer">
        {[1, 2, 3].map((item) => (
          <span className="node-footer-item" key={item}>
            OS
          </span>
        ))}
      </div>
    </>
  );
};

const renderForeignObjectNode = ({
  nodeDatum,
  toggleNode,
  foreignObjectProps,
}: {
  nodeDatum: CustomTreeNodeDatum;
  toggleNode: () => void;
  foreignObjectProps: any;
}) => (
  <g>
    <foreignObject {...foreignObjectProps}>
      <button
        onClick={toggleNode}
        className={getClassNames("tree__node-box", [
          [nodeDatum?.typeName === "AG", "ag"],
        ])}
      >
        <div className="node-item">
          <span
            className={`${getClassNames("node-icon-name", [
              [nodeDatum?.type === "secondary", "secondary"],
            ])} node-icon`}
          >
            {nodeDatum?.typeName}
          </span>
          <h3 className="node-title">{nodeDatum.name}</h3>
        </div>
        <div className="node-item">
          <span className="node-icon node-icon-org-bg"></span>
          <h3 className="node-secondary-title">KÖK</h3>
        </div>
        {renderEnergyStatus(nodeDatum)}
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
  const [translate, setTranslate] = useState({ x: 696, y: 200 });
  const [orientation, setOrientation] = useState<Orientation>("vertical");
  const [zoomLevel, setZoomLevel] = useState(0.7);
  const [initialDepth, setInitialDepth] = useState(100);

  const [dataKey, setDataKey] = useState("false");

  const nodeSize = { x: 200, y: 200 };
  const foreignObjectProps = {
    width: nodeSize.x,
    height: nodeSize.y,
    x: -80,
    y: -80,
  };

  const rotateHandler = () => {
    setOrientation(
      (prev) => (prev === "vertical" ? "horizontal" : "vertical") as Orientation
    );
  };
  const handleZoomIn = () => setZoomLevel((prev) => Math.min(prev + 0.5, 2));
  const handleZoomOut = () => setZoomLevel((prev) => Math.max(prev - 0.5, 0.2));
  const hasOffAncestor = (node: any): boolean => {
    let current = node;
    let count = 0;
    while (current) {
      if (count > 0 && current.data?.attributes?.energyType === "off") {
        return true;
      }
      count++;
      current = current.parent;
    }
    return false;
  };
  const getDynamicPathClass = (link: TreeLinkDatum) => {
    const targetNode = link.target;
    if ((targetNode?.data as any)?.typeName === "AG") {
      return "link__ag";
    } else if (hasOffAncestor(targetNode)) {
      return "link__red";
    } else {
      return "link__og";
    }
  };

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
        data={orgChart}
        translate={translate}
        nodeSize={nodeSize}
        renderCustomNodeElement={(rd3tProps) =>
          renderForeignObjectNode({ ...rd3tProps, foreignObjectProps })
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
