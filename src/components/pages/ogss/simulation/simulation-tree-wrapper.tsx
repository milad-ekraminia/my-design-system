import { Loader } from "@/components/ui/loader/loader";
import "./simulation.scss";
import SimulationTree from "./simulation-tree";
import { TreeFilter } from "../outages/tree-filter";
export const SimulationTreeWrapper = ({
  data,
  isLoading,
  showUnWatched,
  searchValue,
  setSearchValue,
  onSearch,
  handleMonitoringChange,
  checkedSystems,
  onClearSearch,
  rotate,
  goUp,
}: {
  data: any;
  isLoading: boolean;
  showUnWatched?: any;
  searchValue: string;
  setSearchValue: (value: string) => void;
  onSearch: () => void;
  handleMonitoringChange: (value: string, checked: boolean) => void;
  checkedSystems: any;
  onClearSearch: any;
  rotate: boolean;
  goUp: boolean;
}) => {
  return (
    <div className="simulation__wrapper">
      {data && !isLoading ? (
        <div className="simulation__wrapper-content">
          <TreeFilter
            searchValue={searchValue}
            setSearchValue={setSearchValue}
            onSearch={onSearch}
            handleMonitoringChange={handleMonitoringChange}
            checkedSystems={checkedSystems}
            onClearSearch={onClearSearch}
          />
          <SimulationTree
            treeData={data}
            showUnWatched={showUnWatched}
            rotate={rotate}
            goUp={goUp}
          />
        </div>
      ) : isLoading ? (
        <Loader />
      ) : (
        "Lütfen OMP Id giriniz."
      )}
    </div>
  );
};
