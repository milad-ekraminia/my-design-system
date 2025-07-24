import { useState } from "react";
import { ActionRows } from "./action-rows";
import "./index.scss";
import { ListSideBar } from "./list-sidebar";
import { getClassNames } from "@/helpers/get-class-names";
import { ControllableTabs } from "@/components/ui/controllable-tabs";
import { TreeFilter } from "./tree-filter";
import OutageTreeChart from "./outage-tree";
import { useQueryClient } from "@tanstack/react-query";

export const TreeOutagesWrapper = () => {
  const [showFull, setShowFull] = useState(false);
  const [goUp, setGoUp] = useState(false);
  const [rotate, setRotate] = useState(false);
  const [showUnWatched, setShowUnWatched] = useState(false);
  const [showInformation, setShowInformation] = useState(false);
  const triggerGoUp = () => setGoUp(true);
  const triggerRotate = () => setRotate(true);
  console.log("🚀 ~ TreeOutagesWrapper ~ rotate:", rotate);
  const queryClient = useQueryClient();
  const handleRefetch = () => {
    queryClient.invalidateQueries({
      queryKey: ["outageTreeNodes"],
    });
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
        <div
          className={getClassNames("tree-outages__content", [
            [showFull, "show-full"],
          ])}
        >
          <ListSideBar />
          <div className="outage-tree-wrapper">
            <ControllableTabs
              refreshHandler={handleRefetch}
              clickHandler={() => {}}
            />
            <div className="tree-content">
              <TreeFilter />
              <OutageTreeChart
                rotate={rotate}
                goUp={goUp}
                triggerGoUp={triggerGoUp}
                triggerRotate={triggerRotate}
              />
            </div>
          </div>
        </div>
      </div>
      {showInformation && (
        <div className="information-modal">
          {/* Information modal content goes here */}
        </div>
      )}
    </>
  );
};
