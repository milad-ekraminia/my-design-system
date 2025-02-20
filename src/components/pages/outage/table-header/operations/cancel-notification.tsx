import Table from "@/components/ui/Table/table";
import {
  CancelNotificationColumn,
  CancelNotificationData,
} from "@/helpers/data/outage";
import { useState } from "react";
interface CancelNotificationProps {
  itemAmount: number;
  notificationText?: JSX.Element | null;
}
const CancelNotification = ({
  itemAmount,
  notificationText = null,
}: CancelNotificationProps) => {
  const [chosenRows, setChosenRows] = useState<number[]>([
    ...CancelNotificationData.map((row) => row.id),
  ]);

  const selectRowsHandler = (id: number, isAll = false) => {
    if (isAll) {
      if (chosenRows.length === CancelNotificationData.length) {
        deselectAllRows();
      } else {
        selectAllRows();
      }
    } else {
      if (chosenRows.includes(id)) {
        setChosenRows(chosenRows.filter((rowId) => rowId !== id));
      } else {
        setChosenRows([...chosenRows, id]);
      }
    }
  };
  const selectAllRows = () => {
    setChosenRows(CancelNotificationData.map((row) => row.id));
  };
  const deselectAllRows = () => {
    setChosenRows([]);
  };
  return itemAmount == 1 ? (
    <p className="operation-notif-body">{notificationText}</p>
  ) : (
    <div className="multiple-cancel-notification">
      <Table
        data={CancelNotificationData}
        columns={CancelNotificationColumn}
        isLoading={false}
        renderLoading={() => <div>Loading...</div>}
        maxHeight="400px"
        hasPagination={false}
        hasCheckbox={true}
        selectRowsHandler={selectRowsHandler}
        selectedRows={chosenRows}
      />
    </div>
  );
};

export default CancelNotification;
