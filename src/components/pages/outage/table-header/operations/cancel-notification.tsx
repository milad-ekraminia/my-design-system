import SelectInput from "@/components/ui/input/select-input/select-input";
import { TextArea } from "@/components/ui/input/textarea/textarea";
import { cancelationReasonsOptions } from "@/helpers/data/notification";
import {
  // archiveOutageColumn as archiveOutageColumnConfig,
  archiveOutageData,
  outageColumns as outageColumnsConfig,
  // plannedOutageColumn as plannedOutageColumnConfig,
  plannedOutageData,
} from "@/helpers/data/outage";
import { useOutages } from "@/hooks/outage";
import { openDrawer } from "@/store/app/drawer-slice";
import { useEffect } from "react";
// import { useDispatch } from "react-redux";
interface CancelNotificationProps {
  selectedRows: number[];
  cancelationStep: number;

  modalValues?: {
    title: string;
    type: string;
    text: JSX.Element | null;
    description: string;
  };
  handleCloseModal: () => void;
  formValues: { reason: number; description: string };
  setFormValues: React.Dispatch<
    React.SetStateAction<{ reason: number; description: string }>
  >;
  chosenRows: number[];
  setChosenRows: React.Dispatch<React.SetStateAction<number[]>>;
}
const CancelNotification = ({
  selectedRows,
  modalValues,
  cancelationStep,
  handleCloseModal,
  formValues,
  setFormValues,
  chosenRows,
  setChosenRows,
}: CancelNotificationProps) => {
  // const dispatch = useDispatch();

  // const handleRowClick = (rowData: number, type: string) => {
  //   handleCloseModal();
  //   dispatch(openDrawer({ title: "TBC524", type, id: rowData }));
  // };

  // const archiveOutageColumn = archiveOutageColumnConfig(handleRowClick);
  // const plannedOutageColumn = plannedOutageColumnConfig(handleRowClick);

  // const { data } = useOutages();

  // const cancellationData = data?.data?.items?.filter((item) =>
  //   selectedRows?.includes(item.outageID)
  // );

  // const getDataArr = () => {
  //   if (modalValues?.type === "planned-outage") {
  //     return plannedOutageData;
  //   } else if (modalValues?.type === "archive-notif") {
  //     return archiveOutageData;
  //   } else {
  //     return cancellationData;
  //   }
  // };

  // const dataArr = getDataArr();

  // useEffect(() => {
  //   setChosenRows([...dataArr?.map((row) => row?.outageID)]);
  // }, []);

  // const selectRowsHandler = (id: number, isAll = false) => {
  //   if (isAll) {
  //     if (chosenRows?.length === dataArr?.length) {
  //       deselectAllRows();
  //     } else {
  //       selectAllRows();
  //     }
  //   } else {
  //     if (chosenRows?.includes(id)) {
  //       setChosenRows(chosenRows?.filter((rowId) => rowId !== id));
  //     } else {
  //       setChosenRows([...chosenRows, id]);
  //     }
  //   }
  // };

  // const selectAllRows = () => {
  //   setChosenRows(dataArr?.map((row) => row?.outageID));
  // };

  // const deselectAllRows = () => {
  //   setChosenRows([]);
  // };

  // const handleOutageRowClick = (rowData: number) => {
  //   dispatch(openDrawer({ title: "TBC524", type: "outage", id: rowData }));
  // };

  // const outageColumns = outageColumnsConfig(handleOutageRowClick);

  const handleChange = (key: "reason" | "description", value: string) => {
    setFormValues((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  console.log("selectedRows:  ", selectedRows, "modalValues : ", modalValues);

  const renderContent = () => {
    if (cancelationStep == 0 || modalValues?.type != "cancel-notif") {
      // if (selectedRows?.length == 1) {
      return <p className="operation-notif-body">{modalValues?.text}</p>;
      // }
      // else {
      //   const tableData =
      //     modalValues?.type === "planned-outage"
      //       ? plannedOutageData
      //       : modalValues?.type === "archive-notif"
      //         ? archiveOutageData
      //         : cancellationData;

      //   const tableColumns =
      //     modalValues?.type === "planned-outage"
      //       ? plannedOutageColumn
      //       : modalValues?.type === "archive-notif"
      //         ? archiveOutageColumn
      //         : outageColumns;

      //   return (
      //     <div className="multiple-cancel-notification">
      //       <Table
      //         data={tableData}
      //         columns={tableColumns}
      //         isLoading={false}
      //         renderLoading={() => <div>Loading...</div>}
      //         maxHeight="400px"
      //         hasPagination={false}
      //         hasCheckbox={true}
      //         selectRowsHandler={selectRowsHandler}
      //         selectedRows={chosenRows}
      //         idKey="outageID"
      //       />
      //     </div>
      //   );
      // }
    } else {
      return (
        <div className="outage-cancelation__reason">
          <SelectInput
            placeholder="İptal Nedeni seçiniz"
            label="İptal Nedeni"
            setValue={(value: string) => handleChange("reason", value)}
            options={cancelationReasonsOptions ?? []}
          />
          <TextArea
            label="Açıklama"
            placeholder="Metin giriniz."
            value={formValues.description}
            textAreaHandler={(e) => handleChange("description", e.target.value)}
          />
        </div>
      );
    }
  };

  return renderContent();
};
export default CancelNotification;
