import Table from "@/components/ui/Table/table";
import {
  notificationColumns,
  notificationData,
} from "@/helpers/data/notification";
import NotificationTableHeader from "./table-header/notification-table-header";
import { useState } from "react";
import './notification.scss'
const NotificationTable = () => {
  const [selectedRows, setSelectedRows] = useState<number[]>([]);

  const selectRowsHandler = (id: number, isAll = false) => {
    if (isAll) {
      if (selectedRows.length === notificationData.length) {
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
    setSelectedRows(notificationData.map((row) => row.id));
  };
  const deselectAllRows = () => {
    setSelectedRows([]);
  };
  return (
    <div style={{ gridColumn: "span 12" }} className="">
      <Table
        data={notificationData}
        columns={notificationColumns}
        isLoading={false}
        renderLoading={() => <div>Loading...</div>}
        maxHeight="400px"
        headerChildren={<NotificationTableHeader selectedRows={selectedRows} />}
        selectRowsHandler={selectRowsHandler}
        hasCheckbox
        selectedRows={selectedRows}
      />
    </div>
  );
};

export default NotificationTable;
