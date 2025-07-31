import { useEffect, useState } from "react";
import { ActionRows } from "./action-rows";
import "./index.scss";
import { ListSideBar } from "./list-sidebar";
import { getClassNames } from "@/helpers/get-class-names";
import { ControllableTabs } from "@/components/ui/controllable-tabs";
import { TreeFilter } from "./tree-filter";
import OutageTreeChart from "./outage-tree";
import { InfoModal } from "./info-modal";
import { useDispatch, useSelector } from "react-redux";
import { useOutageTreeNodes } from "@/hooks/ogss/outage/use-outage-tree-nodes";
import {
  clearHighlightedNodes,
  setHighlightedNodes,
} from "@/store/app/highlighted-nodes-slice";
import { searchNodeInTree } from "@/helpers/get-matching-node-names";
import { getNodesByMonitoringSystems } from "@/helpers/get-nodes-by-monitoring-system";
import Modal from "@/components/ui/modal-wrapper/modal-wrapper";
import type { HighlightType } from "@/store/app/highlighted-nodes-slice";
import { clearAllOutageTabs } from "@/store/app/outage-tabs-slice";
export const TreeOutagesWrapper = () => {
  const dispatch = useDispatch();
  const [showFull, setShowFull] = useState(false);
  const [goUp, setGoUp] = useState(false);
  const [rotate, setRotate] = useState(false);
  const [showUnWatched, setShowUnWatched] = useState(false);
  const [showInformation, setShowInformation] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const [checkedSystems, setCheckedSystems] = useState<string[]>([]);
  type MonitoringSystem = "OSOS" | "SCADA" | "YGVT";
  const tabs = useSelector((state: any) => state.outageTabs);
  const trees = useSelector((state: any) => state.highlightedNodes);
  console.log("🚀 ~ TreeOutagesWrapper ~ trees:", trees)
  const activeTab: any = Object.values(tabs).find((tab: any) => tab.isActive);
  const {
    data: treeData,
    isLoading,
    refetch,
  } = useOutageTreeNodes({
    ompId: activeTab?.ompId,
    outageId: activeTab?.outageId,
    requestReason: activeTab?.requestReason,
  });
  const handleRefetch = () => {
    refetch();
  };
  const onSearch = () => {
    const upperCaseSearchValue = searchValue.toUpperCase();
    const matchedNodeNames = searchNodeInTree(treeData, upperCaseSearchValue);
    if (matchedNodeNames.length > 0) {
      dispatch(
        setHighlightedNodes({
          type: "treeSearch",
          nodeNames: matchedNodeNames,
        })
      );
    }
  };
  const onClearSearch = () => {
    setSearchValue("");
    dispatch(clearHighlightedNodes("treeSearch"));
    dispatch(setHighlightedNodes({ type: "monitoringSystems", nodeNames: [] }));
    dispatch(setHighlightedNodes({ type: "unMarkedDevice", nodeNames: [] }));
    setCheckedSystems([]);
  };
  const toggleCheckbox = (system: string, isChecked: boolean) => {
    const newChecked = isChecked
      ? [...checkedSystems, system]
      : checkedSystems.filter((s) => s !== system);

    setCheckedSystems(newChecked);

    if (system === "İzlenmeyenler") {
      if (treeData) {
        const matched = isChecked
          ? getNodesByMonitoringSystems(treeData, [], true)
          : [];
        dispatch(
          setHighlightedNodes({ type: "unMarkedDevice", nodeNames: matched })
        );
      }
    } else {
      const validSystems = newChecked.filter((s): s is MonitoringSystem =>
        ["OSOS", "SCADA", "YGVT"].includes(s)
      );

      if (treeData && validSystems.length > 0) {
        const matched = getNodesByMonitoringSystems(
          treeData,
          validSystems,
          false
        );
        dispatch(
          setHighlightedNodes({ type: "monitoringSystems", nodeNames: matched })
        );
      } else {
        dispatch(
          setHighlightedNodes({ type: "monitoringSystems", nodeNames: [] })
        );
      }
    }
  };
  // const handleMonitoringChange = ( checked: boolean) => {

  //     if (treeData) {
  //        const validSystems = checkedSystems.filter(
  //          (s): s is MonitoringSystem => ["OSOS", "SCADA", "YGVT"].includes(s)
  //        );
  //       const matched = checked
  //         ? getNodesByMonitoringSystems(treeData, validSystems)
  //         : [];
  //       console.log("🚀 ~ handleMonitoringChange ~ matched:", matched);
  //       dispatch(
  //         setHighlightedNodes({ type: "monitoringSystems", nodeNames: matched })
  //       );
  //     }
  // };
  useEffect(() => {
    return () => {
      // This runs when component unmounts (page is changed)
      const highlightTypes: HighlightType[] = [
        "treeSearch",
        "monitoringSystems",
        "markedNotification",
        "markedOutage",
        "markedDevice",
      ];

      highlightTypes.forEach((type) => dispatch(clearHighlightedNodes(type)));
      dispatch(clearAllOutageTabs());
    };
  }, []);
  return (
    <>
      <div className="tree-outages">
        <ActionRows
          showFull={showFull}
          setShhowFull={setShowFull}
          setGoUp={setGoUp}
          goUp={goUp}
          setRotate={setRotate}
          showUnWatched={showUnWatched}
          setShowUnWatched={setShowUnWatched}
          setShowInformation={setShowInformation}
          rotate={rotate}
        />
        <div className={"tree-outages__content"}>
          <ListSideBar />
          <div className="outage-tree-wrapper">
            <ControllableTabs refreshHandler={handleRefetch} />
            <div className="tree-content">
              <TreeFilter
                searchValue={searchValue}
                setSearchValue={setSearchValue}
                onSearch={onSearch}
                handleMonitoringChange={toggleCheckbox}
                checkedSystems={checkedSystems}
                onClearSearch={onClearSearch}
              />
              <OutageTreeChart
                rotate={rotate}
                goUp={goUp}
                treeData={treeData}
                isLoading={isLoading}
                showUnWatched={showUnWatched}
              />
            </div>
          </div>
        </div>
      </div>
      {showInformation && (
        <InfoModal setIsOpen={setShowInformation} isOpen={showInformation} />
      )}
      {showFull && (
        <Modal
          modalSize="full"
          onClose={() => setShowFull(false)}
          isOpen={showFull}
        >
          <div
            className="tree-outages"
            style={{
              padding: "3rem 1rem 1rem 1rem",
            }}
          >
            <ActionRows
              showFull={showFull}
              setShhowFull={setShowFull}
              setGoUp={setGoUp}
              goUp={goUp}
              setRotate={setRotate}
              showUnWatched={showUnWatched}
              setShowUnWatched={setShowUnWatched}
              setShowInformation={setShowInformation}
              rotate={rotate}
            />
            <div
              className={getClassNames("tree-outages__content", [
                [true, "show-full"],
              ])}
            >
              <ListSideBar />
              <div className="outage-tree-wrapper">
                <ControllableTabs refreshHandler={handleRefetch} />
                <div className="tree-content">
                  <TreeFilter
                    searchValue={searchValue}
                    setSearchValue={setSearchValue}
                    onSearch={onSearch}
                    handleMonitoringChange={toggleCheckbox}
                    checkedSystems={checkedSystems}
                    onClearSearch={onClearSearch}
                  />
                  <OutageTreeChart
                    rotate={rotate}
                    goUp={goUp}
                    treeData={treeData}
                    isLoading={isLoading}
                    showUnWatched={showUnWatched}
                  />
                </div>
              </div>
            </div>
          </div>
        </Modal>
      )}
    </>
  );
};
