import { useEffect, useState } from "react";
import { SimulationForm } from "./form";
import { SimulationTreeWrapper } from "./simulation-tree-wrapper";
import { ActionRows } from "./action-rows";
import { useSimulatiorTreeNodes } from "@/hooks/ogss/simulation/use-get-simulation-data";
import {
  clearHighlightedNodes,
  setHighlightedNodes,
} from "@/store/app/highlighted-nodes-slice";
import { getNodesByMonitoringSystems } from "@/helpers/get-nodes-by-monitoring-system";
import { searchNodeInTree } from "@/helpers/get-matching-node-names";
import { useDispatch, useSelector } from "react-redux";
import { InfoModal } from "../outages/info-modal";
import Modal from "@/components/ui/modal-wrapper/modal-wrapper";
import type { HighlightType } from "@/store/app/highlighted-nodes-slice";
import { OutageTreeDetails } from "../outages/outage-tree-detail";
import { closeDrawer } from "@/store/app/drawer-slice";

export const Simulation = () => {
  const dispatch = useDispatch();

  const [param, setParam] = useState("");
  const [showFull, setShowFull] = useState(false);
  const [goUp, setGoUp] = useState(false);
  const [rotate, setRotate] = useState(false);
  const [showUnWatched, setShowUnWatched] = useState(true);
  const [showInformation, setShowInformation] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const [checkedSystems, setCheckedSystems] = useState<string[]>([]);
  type MonitoringSystem = "OSOS" | "SCADA";

  const onClickHandler = (params: string) => {
    setParam(params);
  };
  const { data, isLoading } = useSimulatiorTreeNodes(param);
  const onSearch = () => {
    const upperCaseSearchValue = searchValue.toUpperCase();
    const matchedNodeNames = searchNodeInTree(data, upperCaseSearchValue);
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
    dispatch(clearHighlightedNodes("markedNotification"));
    dispatch(clearHighlightedNodes("markedOutage"));
    dispatch(clearHighlightedNodes("markedDevice"));
    setCheckedSystems([]);
  };
  const toggleCheckbox = (system: string, isChecked: boolean) => {
    const newChecked = isChecked
      ? [...checkedSystems, system]
      : checkedSystems.filter((s) => s !== system);

    setCheckedSystems(newChecked);

    if (system === "İzlenmeyenler") {
      if (data) {
        const matched = isChecked
          ? getNodesByMonitoringSystems(data, [], true)
          : [];
        dispatch(
          setHighlightedNodes({ type: "unMarkedDevice", nodeNames: matched })
        );
      }
    } else {
      const validSystems = newChecked.filter((s): s is MonitoringSystem =>
        ["OSOS", "SCADA"].includes(s)
      );

      if (data && validSystems.length > 0) {
        const matched = getNodesByMonitoringSystems(data, validSystems, false);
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
    };
  }, []);
  const { isOpen, type, id, clickedNode, rowData } = useSelector(
    (state: any) => state.drawer
  );
  return (
    <>
      <div className="simulation">
        <div className="simulation__header">
          <SimulationForm onClickHandler={onClickHandler} />
          {data ? (
            <ActionRows
              showFull={showFull}
              setShhowFull={setShowFull}
              setGoUp={setGoUp}
              goUp={goUp}
              setRotate={setRotate}
              showUnWatched={showUnWatched}
              setShowUnWatched={setShowUnWatched}
              rotate={rotate}
              setShowInformation={setShowInformation}
            />
          ) : null}
        </div>
        <SimulationTreeWrapper
          data={data}
          isLoading={isLoading}
          showUnWatched={showUnWatched}
          searchValue={searchValue}
          setSearchValue={setSearchValue}
          onSearch={onSearch}
          handleMonitoringChange={toggleCheckbox}
          checkedSystems={checkedSystems}
          onClearSearch={onClearSearch}
          rotate={rotate}
          goUp={goUp}
        />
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
            className="simulation"
            style={{
              padding: "3rem 1rem",
              height: "100%",
            }}
          >
            <div className="simulation__header">
              <SimulationForm onClickHandler={onClickHandler} />
              {data ? (
                <ActionRows
                  showFull={showFull}
                  setShhowFull={setShowFull}
                  setGoUp={setGoUp}
                  goUp={goUp}
                  setRotate={setRotate}
                  showUnWatched={showUnWatched}
                  setShowUnWatched={setShowUnWatched}
                  rotate={rotate}
                  setShowInformation={setShowInformation}
                />
              ) : null}
            </div>
            <SimulationTreeWrapper
              data={data}
              isLoading={isLoading}
              showUnWatched={showUnWatched}
              searchValue={searchValue}
              setSearchValue={setSearchValue}
              onSearch={onSearch}
              handleMonitoringChange={toggleCheckbox}
              checkedSystems={checkedSystems}
              onClearSearch={onClearSearch}
              rotate={rotate}
              goUp={goUp}
            />
          </div>
        </Modal>
      )}
      {type == "outageTreeDetail" ? (
        <OutageTreeDetails
          selectedRows={[id as number]}
          isDrawerOpen={isOpen}
          closeDrawer={() => {
            dispatch(closeDrawer());
          }}
          clickedNode={clickedNode}
          treeData={data}
          isLoading={isLoading}
          parentItemData={rowData}
        />
      ) : null}
    </>
  );
};
