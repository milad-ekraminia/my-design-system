import Tree, { Orientation } from "react-d3-tree";
import { useEffect, useRef, useState } from "react";

import { getDynamicPathClass, transformTreeData } from "@/helpers/tree-utils";
import { fetchTreeNodes } from "@/services/tree/treeNodes";
import { Loader } from "@/components/ui/loader/loader";
import { renderOutageNode } from "@/components/ui/tree-chart/node";
import { useOutageTreeNodes } from "@/hooks/ogss/outage/use-outage-tree-nodes";
import { useSelector } from "react-redux";

interface OutageTreeChartProps {
  rotate?: boolean;
  goUp?: boolean;
  triggerRotate?: any;
  triggerGoUp?: any;
}
const OutageTreeChart = ({
  rotate,
  goUp,
  triggerRotate,
  triggerGoUp,
}: OutageTreeChartProps) => {
  const tabs = useSelector((state: any) => state.outageTabs);
  const activeTab: any = Object.values(tabs).find((tab: any) => tab.isActive);

  const [data, setData] = useState<any>([]);
  const [renderKey, setRenderKey] = useState(0);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [translate] = useState({ x: 696, y: 200 });
  const [orientation, setOrientation] = useState<Orientation>("vertical");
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

  const { data: treeData, isLoading } = useOutageTreeNodes({
    ompId: activeTab?.ompId,
    outageId: activeTab?.outageId,
    requestReason: activeTab?.requestReason,
  });

  useEffect(() => {
    if (treeData) {
      setData(treeData);
      setRenderKey((prev) => prev + 1);
    }
  }, [treeData]);

  const getParentNode = async () => {
    const parentId = data[0].parentId;
    try {
      const res = await fetchTreeNodes({
        ompId: Number(parentId),
        requestReason: 0,
      });

      const transformedData = transformTreeData(res);
      setData(transformedData);
    } catch (error) {
      console.error(error);
    }
  };
  useEffect(() => {

      getParentNode();

  
  }, [goUp]);

  useEffect(() => {

      rotateHandler();

  }, [rotate]);
  return (
    <div className="tree" ref={containerRef}>
      {isLoading ? (
        <Loader />
      ) : data.length > 0 ? (
        <Tree
          key={renderKey}
          zoom={1}
          zoomable={true}
          data={data as any}
          translate={translate}
          nodeSize={nodeSize}
          renderCustomNodeElement={(rd3tProps) =>
            renderOutageNode({
              ...rd3tProps,
              foreignObjectProps,
              orientation,
            })
          }
          orientation={orientation}
          pathFunc={"diagonal"}
          pathClassFunc={getDynamicPathClass}
        />
      ) : (
        <div className="tree__message"> Veri bulunamadı.</div>
      )}
    </div>
  );
};

export default OutageTreeChart;
