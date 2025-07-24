import { useSimulatiorTreeNodes } from "@/hooks/ogss/simulation/use-get-simulation-data";
import { HistoricalNetworkForm } from "./form";
import { HistoricalNetworkTreeWrapper } from "./historical-network-tree-wrapper";
import { useState } from "react";
import { ActionRows } from "../simulation/action-rows";

export const HistoricalNetwork = () => {
  const [param, setParam] = useState("");
  const [showFull, setShowFull] = useState(false);
  const [goUp, setGoUp] = useState(false);
  const [rotate, setRotate] = useState(false);
  const [showUnWatched, setShowUnWatched] = useState(false);
  const triggerGoUp = () => setGoUp(true);
  const triggerRotate = () => setRotate(true);
  const onClickHandler = (params: string) => {
    console.log("🚀 ~ onClickHandler ~ params:", params);
    setParam(params);
  };
  const { data, isLoading } = useSimulatiorTreeNodes(param);
  return (
    <div className="simulation">
      <div className="simulation__header">
        <HistoricalNetworkForm onClickHandler={onClickHandler} />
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
          />
        ) : null}
      </div>
      <HistoricalNetworkTreeWrapper data={data} isLoading={isLoading} />
    </div>
  );
};
