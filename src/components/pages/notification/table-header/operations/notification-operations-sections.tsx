import { NotificationModal } from "@/components/ui/notification/notification-modal/notification-modal";
import {
  outageColumns as outageColumnsConfig,
  outageData,
} from "@/helpers/data/outage";
import { openDrawer } from "@/store/app/drawer-slice";
import { useState } from "react";
import { useDispatch } from "react-redux";
import DetailsDrawer from "./details-drawer";
import { DrawerForms } from "./drawer-forms";
import { DrawerTable } from "./drawer-table";
import ForwardNotification from "./forward-notification-drawer";
import NotificationCancelation from "./notification-cancelation";
interface OperationsSectionProps {
  selectedRows: number[];
  isModalOpen: boolean;
  isDrawerOpen: boolean;
  isDetailsDrawerOpen: boolean;
  tableDrawer: boolean;
  forwardDrawer: boolean;
  drawerValues: {
    title: string;
    type: string;
  };
  cancelationStep: number;
  setIsDrawerOpen: (value: boolean) => void;
  setIsDetailsDrawerOpen: (value: boolean) => void;
  setForwardDrawer: (value: boolean) => void;
  setTableDrawer: (value: boolean) => void;
  handleCloseModal: () => void;
  handleConfirm: ({
    chosenRows,
    formValues,
  }: {
    chosenRows: number[];
    formValues: { reason: number; description: string };
  }) => void;
  handleCancel: () => void;
}
const NotificationOperationsSections = ({
  selectedRows,
  isModalOpen,
  isDrawerOpen,
  isDetailsDrawerOpen,
  tableDrawer,
  forwardDrawer,
  cancelationStep,
  drawerValues,
  setIsDrawerOpen,
  setIsDetailsDrawerOpen,
  handleCloseModal,
  handleConfirm,
  handleCancel,
  setForwardDrawer,
  setTableDrawer,
}: OperationsSectionProps) => {

  console.log("selectedRows : ", selectedRows)

  const dispatch = useDispatch();
  const [chosenRows, setChosenRows] = useState<number[]>([]);
  const [formValues, setFormValues] = useState({
    reason: -1,
    description: "",
  });
  const handleRowClick = (rowData: number) => {
    dispatch(openDrawer({ title: "TBC524", type: "outage" }));
  };
  const outageColumns = outageColumnsConfig(handleRowClick);

  return (
    <>
      <NotificationModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        title={"Bildirimi İptal Et"}
        onConfirm={() => {
          handleConfirm({ chosenRows: selectedRows, formValues });
        }}
        onCancel={handleCancel}
        submitButtonText="Onayla"
        cancelButtonText="Vazgeç"
        footerType="confirmationNotif"
        modalSize="md"
      >
        <NotificationCancelation
          selectedRows={selectedRows}
          cancelationStep={cancelationStep}
          handleCancel={handleCancel}
          formValues={formValues}
          setFormValues={setFormValues}
          chosenRows={chosenRows}
          setChosenRows={setChosenRows}
        />
      </NotificationModal>
      <DrawerForms
        drawerValues={drawerValues}
        onClose={() => {
          setIsDrawerOpen(false);
        }}
        isOpen={isDrawerOpen}
      />
      <DrawerTable
        onClose={() => {
          setTableDrawer(false);
        }}
        isOpen={tableDrawer}
        data={outageData}
        columns={outageColumns}
        drawerValues={drawerValues}
      />
      <DetailsDrawer
        isOpen={isDetailsDrawerOpen}
        onClose={() => {
          setIsDetailsDrawerOpen(false);
        }}
        drawerValues={drawerValues}
      />
      <ForwardNotification
        isOpen={forwardDrawer}
        onClose={() => {
          setForwardDrawer(false);
        }}
        drawerValues={drawerValues}
      />
    </>
  );
};

export default NotificationOperationsSections;
