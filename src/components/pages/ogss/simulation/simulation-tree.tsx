import Tree, { Orientation } from "react-d3-tree";
import { useEffect, useRef, useState } from "react";

import { getDynamicPathClass, transformTreeData } from "@/helpers/tree-utils";
import { createNotificationFromTree } from "@/services/tree/notificationFromTree";
import { fetchTreeNodes } from "@/services/tree/treeNodes";
import { renderSimulationNode } from "./simulation-tree-node";
import { useDispatch, useSelector } from "react-redux";
import { Loader } from "@/components/ui/loader/loader";
import { openDrawer } from "@/store/app/drawer-slice";

interface TreeChartProps {
  rotate: boolean;
  goUp: boolean;
  treeData?: any;
  isLoading?: boolean;
  showUnWatched: any;
}
const SimulationTree = ({
  rotate,
  goUp,
  isLoading,
  treeData,
  showUnWatched,
}: TreeChartProps) => {
    const highlightedNodes = useSelector(
      (state: any) => state.highlightedNodes
    );

  const [data, setData] = useState(treeData ?? []);
  const [renderKey, setRenderKey] = useState(0);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [translate] = useState({ x: 696, y: 200 });
  const [orientation, setOrientation] = useState<Orientation>("vertical");
  
  const nodeSize = { x: 260, y: 200 };
  const foreignObjectProps = {
    width: nodeSize.x,
    height: nodeSize.y,
    x: -90,
    y: -52,
  };
  const [cutNotificationList, setCutNotificationList] = useState<any>([]);
  const [giveNotificationList, setGiveNotificationList] = useState<any>([]);
  const [isParentLoading, setIsParentLoading] = useState(false);

  const sendCutNotification = async (id: number) => {
    console.log(id);
    try {
      await createNotificationFromTree({
        id,
        energyState: false,
      });
      setCutNotificationList((oldarray: any) => [...oldarray, id]);
    } catch (error) {
      console.log(error);
    }
  };

  const sendGiveNotification = async (id: number) => {
    console.log(id);
    try {
      const res = await createNotificationFromTree({
        id,
        energyState: true,
      });
      console.log(res);
      setGiveNotificationList((oldarray: any) => [...oldarray, id]);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    if (treeData) {
      const transformed = transformTreeData(treeData);
      setData(transformed);
      setRenderKey((prev) => prev + 1);
    } else {
      setData([]);
    }
  }, [treeData]);
  const getParentNode = async () => {
    const parentId = data[0].parentId;
        setIsParentLoading(true);

    try {
      const res = await fetchTreeNodes({
        ompId: Number(parentId),
        requestReason: 0,
      });

      const transformedData = transformTreeData(res);
      setData(transformedData);
    } catch (error) {
      console.error(error);
    } finally {
      setIsParentLoading(false);
    }
  };
  const rotateHandler = () => {
    setOrientation(
      (prev) => (prev === "vertical" ? "horizontal" : "vertical") as Orientation
    );
  };
  useEffect(() => {
    if (goUp) {
      getParentNode();
    }
  }, [goUp]);

  useEffect(() => {

      rotateHandler();
    
  }, [rotate]);
  const filterUntrackedItems = (data: any) => {
    return data
      .map((item: any) => {
        const newItem = { ...item };
        if (newItem.children && newItem.children.length > 0) {
          newItem.children = filterUntrackedItems(newItem.children);
        }
        const hasMonitoringData =
          newItem.monitoringSystemInfoList.monitoringSystemInfoDetails.length >
          0;
        if (
          hasMonitoringData ||
          (newItem.children && newItem.children.length > 0)
        ) {
          return newItem;
        }
        return null;
      })
      .filter((item: any) => item !== null);
  };
    const dispatch = useDispatch();

    const showDetailHandler = (data: any) => {
      dispatch(
        openDrawer({
          title: "TBC524",
          type: "outageTreeDetail",
          id: data?.id,
          rowData: data,
          clickedNode: true,
        })
      );
    };
  return (
    <div className="tree" ref={containerRef}>
      {isLoading || isParentLoading ? (
        <Loader />
      ) : data?.length > 0 ? (
        <Tree
          key={renderKey}
          zoom={1}
          zoomable={true}
          data={showUnWatched ? filterUntrackedItems(data) : data}
          translate={translate}
          nodeSize={nodeSize}
          renderCustomNodeElement={(rd3tProps) =>
            renderSimulationNode({
              ...rd3tProps,
              foreignObjectProps,
              orientation,
              sendCutNotification,
              sendGiveNotification,
              cutNotificationList,
              giveNotificationList,
              highlightedNodes,
              showDetailHandler,
            })
          }
          orientation={orientation}
          pathFunc={"diagonal"}
          pathClassFunc={getDynamicPathClass}
          // initialDepth={dataKey === "false" ? initialDepth : 0}
          // dataKey={dataKey}
        />
      ) : (
        <div className="tree__message"> Veri bulunamadı.</div>
      )}
    </div>
  );
};

export default SimulationTree;
