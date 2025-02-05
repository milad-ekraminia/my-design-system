import Table from "@/components/ui/Table/table";
import { kesintiColumns, kesintiData } from "@/helpers/data/kesinti";
import KesintiTableHeader from "./table-header/kesinti-table-header";

const KesintiTable = () => {
  return (
    <div style={{ gridColumn: "span 12" }} className="">
      <Table
        data={kesintiData}
        columns={kesintiColumns}
        rowBgColor="bg-light"
        headerBgColor="bg-dark"
        headerTextColor="text-white"
        hideHeader={false}
        openmasterdetail={false}
        isLoading={false}
        renderLoading={() => <div>Loading...</div>}
        maxHeight="400px"
        headerChildren={<KesintiTableHeader />}
      />
    </div>
  );
};

export default KesintiTable;
