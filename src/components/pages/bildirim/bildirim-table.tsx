
import Table from "@/components/ui/Table/table";
import { bildrimColumns, bildrimData } from "@/helpers/data/bildrim";
import BildirimTableHeader from "./table-header/bildirim-table-header";

const BildirimTable = () => {
  return (
    <div style={{ gridColumn: "span 12" }} className="">
      <Table
        data={bildrimData}
        columns={bildrimColumns}
        rowBgColor="bg-light"
        headerBgColor="bg-dark"
        headerTextColor="text-white"
        hideHeader={false}
        openmasterdetail={false}
        isLoading={false}
        renderLoading={() => <div>Loading...</div>}
        maxHeight="400px"
        headerChildren={<BildirimTableHeader />}
      />
    </div>
  );
};

export default BildirimTable;
