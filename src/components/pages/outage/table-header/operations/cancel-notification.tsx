import SelectInput from "@/components/ui/input/select-input/select-input";
import { TextArea } from "@/components/ui/input/textarea/textarea";
import Table from "@/components/ui/Table/table";
import { cancelationReasonsOptions } from "@/helpers/data/notification";
import {
  CancelNotificationColumn,
  CancelNotificationData,
  plannedOutageColumn,
  plannedOutageData,
} from "@/helpers/data/outage";
import { useState } from "react";
interface CancelNotificationProps {
  itemAmount: number;
  cancelationStep: number;
  modalValues?: {
    title: string;
    type: string;
    text: JSX.Element | null;
    description: string;
  };
}
const CancelNotification = ({
  itemAmount,
  modalValues,
  cancelationStep,
}: CancelNotificationProps) => {
  const dataArr =
    modalValues?.type == "planned-outage"
      ? plannedOutageData
      : CancelNotificationData;
  const [chosenRows, setChosenRows] = useState<number[]>([
    ...dataArr.map((row) => row.id),
  ]);

  const selectRowsHandler = (id: number, isAll = false) => {
    if (isAll) {
      if (chosenRows.length === dataArr.length) {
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
    setChosenRows(dataArr.map((row) => row.id));
  };
  const deselectAllRows = () => {
    setChosenRows([]);
  };
  return cancelationStep == 0 || modalValues?.type != "cancel-notif" ? (
    itemAmount == 1 ? (
      <p className="operation-notif-body">{modalValues?.text}</p>
    ) : (
      <div className="multiple-cancel-notification">
        <Table
          data={
            modalValues?.type == "planned-outage"
              ? plannedOutageData
              : CancelNotificationData
          }
          columns={
            modalValues?.type == "planned-outage"
              ? plannedOutageColumn
              : CancelNotificationColumn
          }
          isLoading={false}
          renderLoading={() => <div>Loading...</div>}
          maxHeight="400px"
          hasPagination={false}
          hasCheckbox={true}
          selectRowsHandler={selectRowsHandler}
          selectedRows={chosenRows}
        />
      </div>
    )
  ) : (
    <div className="outage-cancelation__reason">
      <SelectInput
        placeholder="İptal Nedeni seçiniz"
        label="İptal Nedeni"
        setValue={() => {}}
        options={cancelationReasonsOptions ?? []}
      />
      <TextArea label="Açıklama" placeholder="Metin giriniz." />
    </div>
  );
};

export default CancelNotification;
