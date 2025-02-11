import Table from "@/components/ui/Table/table";
import {
  outagesCountColumns,
  outagesCountMockaData,
} from "@/helpers/data/dashboard";
import DashboardTableHeader from "../dashboard-table-header";
import DashboardMap from "../../map-graph/dashboard-map";

const OutagesContent = () => {
  return (
    <>
      <DashboardMap />
      <Table
        data={outagesCountMockaData}
        columns={outagesCountColumns}
        rowBgColor="bg-light"
        headerBgColor="bg-dark"
        headerTextColor="text-white"
        hideHeader={false}
        openmasterdetail={false}
        isLoading={false}
        renderLoading={() => <div>Loading...</div>}
        maxHeight="150px"
        headerChildren={
          <DashboardTableHeader title="İllere Göre Kesinti Sayısı" />
        }
      />
    </>
  );
};

export default OutagesContent;
