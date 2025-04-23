import "./tree-chart.scss";
import Tree, { Orientation } from "react-d3-tree";
import { useRef, useState } from "react";
import { Button } from "../button/button";
import FullScreenSvg from "@/assets/icons/full-screen-svg";
import RotateSvg from "@/assets/icons/rotate-svg";
import CircledArrowTopSvg from "@/assets/icons/circled-arrow-top-svg";
import { orgChart } from "@/helpers/data/tree-map";
import { getDynamicPathClass, transformTreeData } from "@/helpers/tree-utils";
import { renderOutageNode, renderSimulationNode } from "./node";

interface TreeChartProps {
  title: string;
  modalSizeHanlder?: () => void;
  type?: "outage" | "simulation";
}
const TreeChart = ({
  title,
  modalSizeHanlder,
  type = "outage",
}: TreeChartProps) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [translate] = useState({ x: 696, y: 200 });
  const [orientation, setOrientation] = useState<Orientation>("vertical");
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
        zoom={1}
        zoomable={true}
        key={dataKey}
        data={transformTreeData(orgChart) as any}
        translate={translate}
        nodeSize={nodeSize}
        renderCustomNodeElement={(rd3tProps) =>
          type === "simulation"
            ? renderSimulationNode({
                ...rd3tProps,
                foreignObjectProps,
                orientation,
              })
            : renderOutageNode({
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
    </div>
  );
};

export default TreeChart;
