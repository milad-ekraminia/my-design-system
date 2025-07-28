import { useState } from "react";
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
import { getNodesByMonitoringSystem } from "@/helpers/get-nodes-by-monitoring-system";
import Modal from "@/components/ui/modal-wrapper/modal-wrapper";

export const TreeOutagesWrapper = () => {
  const dispatch = useDispatch();
  const [showFull, setShowFull] = useState(false);
  const [goUp, setGoUp] = useState(false);
  const [rotate, setRotate] = useState(false);
  const [showUnWatched, setShowUnWatched] = useState(false);
  const [showInformation, setShowInformation] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const [checkedSystems, setCheckedSystems] = useState<string[]>([]);

  const tabs = useSelector((state: any) => state.outageTabs);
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
    } else {
      // Optionally show "not found" UI
    }
  };
  const onClearSearch = () => {
    setSearchValue("");
    dispatch(clearHighlightedNodes("treeSearch"));
  };
  const toggleCheckbox = (system: string, isChecked: boolean) => {
    const newChecked = isChecked
      ? [...checkedSystems, system]
      : checkedSystems.filter((s) => s !== system);

    setCheckedSystems(newChecked);
    handleMonitoringChange(system, isChecked);
  };
  const handleMonitoringChange = (system: string, checked: boolean) => {
    if (treeData) {
      const matched = checked
        ? getNodesByMonitoringSystem(treeData, system)
        : [];
      dispatch(
        setHighlightedNodes({ type: "monitoringSystems", nodeNames: matched })
      );
    }
  };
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
              padding: "3rem 1rem",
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
