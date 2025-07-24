import { Loader } from "@/components/ui/loader/loader";
import "./index.scss";
import SimulationTree from "./simulation-tree";
import { TreeFilter } from "./tree-filter";
export const SimulationTreeWrapper = ({
  data,
  isLoading,
}: {
  data: any;
  isLoading: boolean;
}) => {
  return (
    <div className="simulation__wrapper">
      {data && !isLoading ? (
        <div className="simulation__wrapper-content">
          <TreeFilter />
          <SimulationTree treeData={data} />
        </div>
      ) : isLoading ? (
        <Loader />
      ) : (
        "Lütfen OMP Id giriniz."
      )}
    </div>
  );
};
