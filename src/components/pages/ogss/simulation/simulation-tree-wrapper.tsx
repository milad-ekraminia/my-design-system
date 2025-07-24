import "./index.scss";
import SimulationTree from "./simulation-tree";
export const SimulationTreeWrapper = ({ data }: { data: any }) => {
  return (
    <div className="simulation__wrapper">
      {data ? <SimulationTree treeData={data} /> : "Lütfen OMP Id giriniz."}
    </div>
  );
};
