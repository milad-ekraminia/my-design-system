import SelectInput from "@/components/ui/input/select-input/select-input";
import { TextArea } from "@/components/ui/input/textarea/textarea";
import Table from "@/components/ui/Table/table";
import { cancelationReasonsOptions } from "@/helpers/data/notification";
import {
  archiveOutageColumn as archiveOutageColumnConfig,
  archiveOutageData,
  plannedOutageColumn as plannedOutageColumnConfig,
  plannedOutageData,
  outageColumns as outageColumnsConfig,
} from "@/helpers/data/outage";
import { useOutages } from "@/hooks/outage";
import { openDrawer } from "@/store/app/drawer-slice";
import { useState } from "react";
import { useDispatch } from "react-redux";
interface CancelNotificationProps {
  selectedRows: number[];
  cancelationStep: number;
  handleCloseModal: () => void;
  modalValues?: {
    title: string;
    type: string;
    text: JSX.Element | null;
    description: string;
  };
}
const CancelNotification = ({
  selectedRows,
  modalValues,
  cancelationStep,
  handleCloseModal,
}: CancelNotificationProps) => {
  const dispatch = useDispatch();

  const handleRowClick = (rowData: number, type: string) => {
    handleCloseModal();
    dispatch(openDrawer({ title: "TBC524", type }));
  };
  const archiveOutageColumn = archiveOutageColumnConfig(handleRowClick);
  const plannedOutageColumn = plannedOutageColumnConfig(handleRowClick);
 
  const { data } = useOutages();
  const cancellationData = data?.items.filter((item) =>
    selectedRows.includes(item.outageID)
  );
  const getDataArr = () => {
    if (modalValues?.type === "planned-outage") {
      return plannedOutageData;
    } else if (modalValues?.type === "archive-notif") {
      return archiveOutageData;
    } else {
      return cancellationData;
    }
  };

  const dataArr = getDataArr();
  const [chosenRows, setChosenRows] = useState<number[]>([
    ...dataArr.map((row) => row?.outageID),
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
    setChosenRows(dataArr.map((row) => row.outageID));
  };
  const deselectAllRows = () => {
    setChosenRows([]);
  };

  const handleOutageRowClick = (rowData: number) => {
    dispatch(openDrawer({ title: "TBC524", type: "outage" }));
  };
  const outageColumns = outageColumnsConfig(handleOutageRowClick);

  console.log("🚀 ~ cancellationData:", cancellationData)
  const renderContent = () => {
    if (cancelationStep == 0 || modalValues?.type != "cancel-notif") {
      if (selectedRows?.length == 1) {
        return <p className="operation-notif-body">{modalValues?.text}</p>;
      } else {
        const tableData =
          modalValues?.type === "planned-outage"
            ? plannedOutageData
            : modalValues?.type === "archive-notif"
            ? archiveOutageData
            : cancellationData;
        const tableColumns =
          modalValues?.type === "planned-outage"
            ? plannedOutageColumn
            : modalValues?.type === "archive-notif"
            ? archiveOutageColumn
            : outageColumns;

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
              idKey="outageID"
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
