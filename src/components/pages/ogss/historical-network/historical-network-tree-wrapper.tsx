import { Loader } from "@/components/ui/loader/loader";
import "./historical-network.scss";
import { TreeFilter } from "../simulation/tree-filter";
import HistoricalTreeChart from "./historical-network-tree";
export const HistoricalNetworkTreeWrapper = ({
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
  rotate?: boolean;
  goUp?: boolean;
}) => {
  return (
    <div className="historical-network__tree__wrapper">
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
            <HistoricalTreeChart
              treeData={data}
              isLoading={isLoading}
              showUnWatched={showUnWatched}
              rotate={rotate}
              goUp={goUp}
            />
          </div>
        ) : isLoading ? (
          <Loader />
        ) : (
          "Lütfen OMP Id ve geçerli bir tarih giriniz."
        )}
      </div>
    </div>
  );
};
