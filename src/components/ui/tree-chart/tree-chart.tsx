import "./tree-chart.scss";
import Tree, { Orientation, TreeLinkDatum, TreeNodeDatum } from "react-d3-tree";
import { EnergySvg } from "@/assets/icons/energy-svg";
import { getClassNames } from "@/helpers/get-class-names";
import { useEffect, useRef, useState } from "react";
import { Button } from "../button/button";
import FullScreenSvg from "@/assets/icons/full-screen-svg";
import RotateSvg from "@/assets/icons/rotate-svg";
import CircledArrowTopSvg from "@/assets/icons/circled-arrow-top-svg";
import { orgChart } from "@/helpers/data/tree-map";

interface CustomTreeNodeDatum extends TreeNodeDatum {
  typeName?: string;
  type?: string;
  attributes?: {
    energyType?: "on" | "off" | "pending";
  };
}

const renderEnergyStatus = (nodeDatum: CustomTreeNodeDatum) => {
  let energyTypeTitle = "Enerji Var";
  let energyTypeIconStroke = "#079455";
  let energyTypeIconClass = "";
  if (nodeDatum?.attributes?.energyType === "off") {
    energyTypeTitle = "Enerji Yok";
    energyTypeIconStroke = "#D92D20";
    energyTypeIconClass = "no-eng";
  }
  if (nodeDatum?.attributes?.energyType === "pending") {
    energyTypeTitle = "Etkilenen Nokta";
    energyTypeIconStroke = "#F79009";
    energyTypeIconClass = "affected-point";
  }
  return (
    <>
      <div className="node-item">
        <span className={`node-icon node-icon-${energyTypeIconClass}`}>
          <EnergySvg stroke={energyTypeIconStroke} />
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
  console.log("🚀 ~ translate:", translate)
  const [orientation, setOrientation] = useState<Orientation>("vertical");
  const [zoomLevel, setZoomLevel] = useState(1);
  const nodeSize = { x: 200, y: 200 };
  const foreignObjectProps = {
    width: nodeSize.x,
    height: nodeSize.y,
    x: -80,
    y: -80,
  };
  // useEffect(() => {
  //   if (containerRef.current) {
  //     const { width, height } = containerRef.current.getBoundingClientRect();
  //     setTranslate({
  //       x: width / 2, 
  //       y: nodeSize.y, 
  //     });
  //   }
  //   return () => {};
  // }, []);

  const rotateHandler = () => {
    setOrientation(
      (prev) => (prev === "vertical" ? "horizontal" : "vertical") as Orientation
    );
  };
  const handleZoomIn = () => setZoomLevel((prev) => Math.min(prev + 0.5, 2));
  const handleZoomOut = () => setZoomLevel((prev) => Math.max(prev - 0.5, 0.2));
  const getDynamicPathClass = (link: TreeLinkDatum) => {
    const targetNode = link.target.data as CustomTreeNodeDatum;

    if (targetNode.typeName === "AG") {
      return "link__ag";
    }
    return "link__og";
  };

  return (
    <div className="tree" ref={containerRef}>
      <div className="tree__header">
        <h3 className="tree__header-title">{title}</h3>
        <div className="tree__header-actions">
          <Button variant="secondary" leftIcon={<CircledArrowTopSvg />}>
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
        key={zoomLevel}
        data={orgChart}
        translate={translate}
        nodeSize={nodeSize}
        renderCustomNodeElement={(rd3tProps) =>
          renderForeignObjectNode({ ...rd3tProps, foreignObjectProps })
        }
        orientation={orientation}
        pathFunc={"diagonal"}
        pathClassFunc={getDynamicPathClass}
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
