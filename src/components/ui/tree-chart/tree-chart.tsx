import "./tree-chart.scss";
import Tree, { Orientation } from "react-d3-tree";
import { useEffect, useRef, useState } from "react";
import { Button } from "../button/button";
import FullScreenSvg from "@/assets/icons/full-screen-svg";
import RotateSvg from "@/assets/icons/rotate-svg";
import CircledArrowTopSvg from "@/assets/icons/circled-arrow-top-svg";
import { getDynamicPathClass, transformTreeData } from "@/helpers/tree-utils";
import { renderOutageNode, renderSimulationNode } from "./node";
import { useOutages } from "@/hooks/outage";
import { fetchTreeNodes } from "@/services/tree/treeNodes";

interface TreeChartProps {
  treeData?: any;
  title: string;
  modalSizeHanlder?: () => void;
  type?: "outage" | "simulation";
  selectedRows?: number[];
}
const TreeChart = ({
  title,
  modalSizeHanlder,
  type = "outage",
  treeData,
  selectedRows,
}: TreeChartProps) => {
  const [data, setData] = useState(treeData ?? []);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [translate] = useState({ x: 696, y: 200 });
  const [orientation, setOrientation] = useState<Orientation>("vertical");
  const [initialDepth, setInitialDepth] = useState(100);
  const [dataKey, setDataKey] = useState("false");
  const outages = useOutages();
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

  async function getTree() {
    try {
      const selectedRowData = outages?.data?.items.find((item: any) =>
        selectedRows?.includes(item.outageID)
      );
      console.log(selectedRowData?.networkElementId);
      console.log(selectedRowData?.outageID);
      if (
        selectedRowData?.networkElementId !== undefined &&
        selectedRowData?.outageID !== undefined
      ) {
        const res = await fetchTreeNodes({
          outageId: selectedRowData?.outageID,
          ompId: selectedRowData?.networkElementId,
          requestReason: 1,
        });
        setData(res);
        console.log(res);
      }
    } catch (error: any) {
      console.log("Fetch error:", error.response);
    }
  }

  useEffect(() => {
    if (selectedRows && selectedRows?.length > 0) {
      getTree();
    }
  }, [selectedRows]);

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

      {data.length > 0 ? (
        <Tree
          zoom={1}
          zoomable={true}
          key={dataKey}
          data={transformTreeData(data) as any}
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
      ) : (
        <div className="tree__message"> Veri bulunamadı.</div>
      )}
    </div>
  );
};

export default TreeChart;
