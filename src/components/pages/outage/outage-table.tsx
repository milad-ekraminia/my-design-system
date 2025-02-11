import Table from "@/components/ui/Table/table";
import { outageColumns, outageData } from "@/helpers/data/outage";
import OutageTableHeader from "./table-header/outage-table-header";

const OutageTable = () => {
  return (
    <div style={{ gridColumn: "span 12" }} className="">
      <Table
        data={outageData}
        columns={outageColumns}
        rowBgColor="bg-light"
        headerBgColor="bg-dark"
        headerTextColor="text-white"
        hideHeader={false}
        openmasterdetail={false}
        isLoading={false}
        renderLoading={() => <div>Loading...</div>}
        maxHeight="400px"
        headerChildren={<OutageTableHeader />}
      />
    </div>
  );
};

export default OutageTable;
