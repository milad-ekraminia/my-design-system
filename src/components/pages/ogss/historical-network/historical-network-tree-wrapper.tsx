import { Loader } from "@/components/ui/loader/loader";
import "./index.scss";
import { TreeFilter } from "../simulation/tree-filter";
import HistoricalTreeChart from "./historical-network-tree";
export const HistoricalNetworkTreeWrapper = ({
  data,
  isLoading,
  triggerRotate,
  triggerGoUp,
}: {
  data: any;
  isLoading: boolean;
  triggerRotate?: any;
  triggerGoUp?: any;
}) => {
  return (
    <div className="historical-network__tree__wrapper">
      <div className="simulation__wrapper">
        {data && !isLoading ? (
          <div className="simulation__wrapper-content">
            <TreeFilter />
            <HistoricalTreeChart
              treeData={data}
              isLoading={isLoading}
              triggerGoUp={triggerGoUp}
              triggerRotate={triggerRotate}
            />
          </div>
        ) : isLoading ? (
          <Loader />
        ) : (
          "    Lütfen OMP Id ve geçerli bir tarih giriniz."
        )}
      </div>
    </div>
  );
};
