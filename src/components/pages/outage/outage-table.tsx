import Table from "@/components/ui/Table/table";
import { outageColumns, outageData } from "@/helpers/data/outage";
import OutageTableHeader from "./table-header/outage-table-header";
import { useState } from "react";
import "./outage.scss";
const OutageTable = () => {
  const [selectedRows, setSelectedRows] = useState<number[]>([]);

  const selectRowsHandler = (id: number, isAll = false) => {
    if (isAll) {
      if (selectedRows.length === outageData.length) {
        deselectAllRows();
      } else {
        selectAllRows();
      }
    } else {
      if (selectedRows.includes(id)) {
        setSelectedRows(selectedRows.filter((rowId) => rowId !== id));
      } else {
        setSelectedRows([...selectedRows, id]);
      }
    }
  };
  const selectAllRows = () => {
    setSelectedRows(outageData.map((row) => row.id));
  };
  const deselectAllRows = () => {
    setSelectedRows([]);
  };
  return (
    <div style={{ gridColumn: "span 12" }} className="">
      <Table
        data={outageData}
        columns={outageColumns}
        isLoading={false}
        renderLoading={() => <div>Loading...</div>}
        maxHeight="400px"
        headerChildren={<OutageTableHeader selectedRows={selectedRows} />}
        selectRowsHandler={selectRowsHandler}
        hasCheckbox
        selectedRows={selectedRows}
      />
    </div>
  );
};

export default OutageTable;
