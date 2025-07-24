import { useState } from "react";
import { SimulationForm } from "./form";
import { SimulationTreeWrapper } from "./simulation-tree-wrapper";
import { ActionRows } from "./action-rows";
import { useSimulatiorTreeNodes } from "@/hooks/ogss/simulation/use-get-simulation-data";

export const Simulation = () => {
  const [param, setParam] = useState("");
  const [showFull, setShowFull] = useState(false);
  const [goUp, setGoUp] = useState(false);
  const [rotate, setRotate] = useState(false);
  const [showUnWatched, setShowUnWatched] = useState(false);
  const triggerGoUp = () => setGoUp(true);
  const triggerRotate = () => setRotate(true);
  const onClickHandler = (params: string) => {
    setParam(params);
  };
  const { data , isLoading } = useSimulatiorTreeNodes(param);

  return (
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
          />
        ) : null}
      </div>
      <SimulationTreeWrapper data={data} isLoading={isLoading} />
    </div>
  );
};
