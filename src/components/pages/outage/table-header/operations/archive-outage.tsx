import {  JSX } from "react";
import { useDispatch } from "react-redux";
import { openDrawer } from "@/store/app/drawer-slice";
import { NotificationModal } from "@/components/ui/notification/notification-modal/notification-modal";
interface ArchiveProps {
  selectedRows: number[];
  outageData: any;
  modalValues?: {
    title: string;
    type: string;
    text: JSX.Element | null;
    description: string;
  };
  isOpen: boolean;
  onClose: () => void;
  title: string;

  handleConfirm:any;
  onCancel: () => void;
  submitButtonText?: string;
  cancelButtonText?: string;
  modalSize?: "sm" | "md" | "lg" | "full";
  footerType?:
    | "confirmationNotif"
    | "confirmationError"
    | "fullNotif"
    | "addNotif"
    | "noFooter";
  formValues: any;
}
const ArchiveOutage = ({
  selectedRows,
  modalValues,
  outageData,
  isOpen,
  onClose,
  title,
  formValues,
  handleConfirm,
  onCancel,
  submitButtonText = "Confirm",
  cancelButtonText = "Cancel",
  footerType = "confirmationNotif",
  modalSize = "sm",
}: ArchiveProps) => {
  console.log("🚀 ~ modalValues:", modalValues)
  const dispatch = useDispatch();

  const outageRow = (id: any) => {
    const outageId = outageData?.find((item: any) => item.outageId === id);
    return outageId;
  };

  const handleRowClick = (rowData: number) => {
    dispatch(
      openDrawer({
        title: "TBC524",
        type: "outage",
        id: rowData,
        rowData: outageRow(rowData),
      })
    );
    onCancel()
  };
  const onConfirm = ()=>{
    handleConfirm({ chosenRows: selectedRows, formValues });
  }
  const notifText = (
    <span className="archive-outage__title">
      <span>Seçtiğiniz</span>
      {selectedRows?.length > 0
        ? selectedRows?.map((item: number, index: number) => (
            <span key={item} className="archive-outage__title-items">
              <button
                className="item-id"
                onClick={() => {
                  handleRowClick(item);
                }}
              >
                {item}
              </button>
              {index < selectedRows.length - 1 && <span>, </span>}
            </span>
          ))
        : null}

      <span>numaralı kesintiye </span>
      <span>arşivlenecektir.</span>
      <span> Onaylıyor musunuz?</span>
    </span>
  );

  const renderContent = () => {
    return <p className="archive-outage">{notifText}</p>;
  };

  return (
    <NotificationModal
      isOpen={isOpen}
      onClose={onClose}
      title={title}
      onConfirm={onConfirm}
      onCancel={onCancel}
      submitButtonText={submitButtonText}
      cancelButtonText={cancelButtonText}
      footerType={footerType}
      modalSize={modalSize}
    >
      {renderContent()}{" "}
    </NotificationModal>
  );
};
export default ArchiveOutage;
