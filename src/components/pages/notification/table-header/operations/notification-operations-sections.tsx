import { NotificationModal } from "@/components/ui/notification/notification-modal/notification-modal";
import { useState } from "react";
import DetailsDrawer from "./details-drawer";
import { CreateUnplannedOutage } from "./craete-unplanned-outage";
import ForwardNotification from "./forward-notification-drawer";
import NotificationCancelation from "./notification-cancelation";
import { SeperateInterruption } from "./seperate-interruption";
import { AssignToInterruption } from "./assign-to-interruptions";

interface OperationsSectionProps {
  selectedRows: number[];
  isModalOpen: boolean;
  isDrawerOpen: boolean;
  isDetailsDrawerOpen: boolean;
  tableDrawer: boolean;
  forwardDrawer: boolean;
  seperateInterruptionShow: boolean;
  drawerValues: {
    title: string;
    type: string;
  };
  cancelationStep: number;
  setIsDrawerOpen: (value: boolean) => void;
  setIsDetailsDrawerOpen: (value: boolean) => void;
  setForwardDrawer: (value: boolean) => void;
  setTableDrawer: (value: boolean) => void;
  setSeperateInterruptionShow: (value: boolean) => void;
  handleCloseModal: () => void;
  handleConfirm: ({
    chosenRows,
    formValues,
  }: {
    chosenRows: number[];
    formValues: { reason: number; description: string };
  }) => void;
  handleCancel: () => void;
  notifData: any;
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
  seperateInterruptionShow,
  setIsDrawerOpen,
  setIsDetailsDrawerOpen,
  handleCloseModal,
  handleConfirm,
  handleCancel,
  setForwardDrawer,
  setTableDrawer,
  setSeperateInterruptionShow,
  notifData,
}: OperationsSectionProps) => {
  const [formValues, setFormValues] = useState({
    reason: -1,
    description: "",
  });

  const outageRow = () => {
    let outageId;
    if (selectedRows.length == 1) {
      outageId = notifData?.find(
        (item: any) => item.notificationId === selectedRows[0]
      );
    }
    return outageId;
  };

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
          setFormValues={setFormValues}
        />
      </NotificationModal>
      {drawerValues?.type == "plansız" ? (
        <CreateUnplannedOutage
          drawerValues={drawerValues}
          onClose={() => {
            setIsDrawerOpen(false);
          }}
          isOpen={isDrawerOpen}
          data={notifData}
          selectedRows={selectedRows}
        />
      ) : null}
      {tableDrawer ? (
        <AssignToInterruption
          onClose={() => {
            setTableDrawer(false);
          }}
          isOpen={tableDrawer}
          drawerValues={drawerValues}
          selectedRows={selectedRows}
        />
      ) : null}
      {isDetailsDrawerOpen ? (
        <DetailsDrawer
          isOpen={isDetailsDrawerOpen}
          onClose={() => {
            setIsDetailsDrawerOpen(false);
          }}
          drawerValues={drawerValues}
        />
      ) : null}
      <ForwardNotification
        isOpen={forwardDrawer}
        onClose={() => {
          setForwardDrawer(false);
        }}
        drawerValues={drawerValues}
      />
      <SeperateInterruption
        onClose={() => {
          setSeperateInterruptionShow(false);
        }}
        isOpen={seperateInterruptionShow}
        drawerValues={drawerValues}
        selectedRows={selectedRows}
        outageId={outageRow()}
      />
    </>
  );
};

export default NotificationOperationsSections;
