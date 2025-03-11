import SelectInput from "@/components/ui/input/select-input/select-input";
import { TextArea } from "@/components/ui/input/textarea/textarea";
import Table from "@/components/ui/Table/table";
import { cancelationReasonsOptions } from "@/helpers/data/notification";
import {
  archiveOutageColumn,
  archiveOutageData,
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

  const getDataArr = () => {
    if (modalValues?.type === "planned-outage") {
      return plannedOutageData;
    } else if (modalValues?.type === "archive-notif") {
      return archiveOutageData;
    } else {
      return CancelNotificationData;
    }
  };

  const dataArr = getDataArr();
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

  console.log("🚀 ~ renderContent ~ modalValues:", cancelationStep);
  const renderContent = () => {
    if (cancelationStep == 0 || modalValues?.type != "cancel-notif") {
      if (itemAmount == 1) {
        // return <p className="operation-notif-body">{modalValues?.text}</p>;
        return <p className="operation-notif-body">{modalValues?.text}</p>;
      } else {
        const tableData =
          modalValues?.type === "planned-outage"
            ? plannedOutageData
            : modalValues?.type === "archive-notif"
            ? archiveOutageData
            : CancelNotificationData;
        const tableColumns =
          modalValues?.type === "planned-outage"
            ? plannedOutageColumn
            : modalValues?.type === "archive-notif"
            ? archiveOutageColumn
            : CancelNotificationColumn;
        // const tableData = () => {
        //   if (modalValues?.type === "planned-outage") {
        //     return plannedOutageData;
        //   } else if (modalValues?.type === "archive-notif") {
        //     return archiveOutageData;
        //   } else {
        //     return CancelNotificationData;
        //   }
        // };
        // const tableColumns = () => {
        //   if (modalValues?.type === "planned-outage") {
        //     return plannedOutageColumn;
        //   } else if (modalValues?.type === "archive-notif") {
        //     return archiveOutageColumn;
        //   } else {
        //     return CancelNotificationColumn;
        //   }
        // };
        return (
          <div className="multiple-cancel-notification">
            <Table
              data={tableData}
              columns={tableColumns}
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
      }
    } else {
      return (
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
    }
  };

  return renderContent();
};
export default CancelNotification;
