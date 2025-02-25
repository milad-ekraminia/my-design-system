import { NotificationModal } from "@/components/ui/notification/notification-modal/notification-modal";
import NotificationCancelation from "./notification-cancelation";
import { DrawerForms } from "./drawer-forms";
import { DrawerTable } from "./drawer-table";
import DetailsDrawer from "./details-drawer";
import ForwardNotification from "./forward-notification-drawer";
import {
  outageOperationColumns,
  outageOperationData,
} from "@/helpers/data/outage";
interface OperationsSectionProps {
  selectedRows: number[];
  isModalOpen: boolean;
  isDrawerOpen: boolean;
  isDetailsDrawerOpen: boolean;
  tableDrawer: boolean;
  forwardDrawer: boolean;
  setIsDrawerOpen: (value: boolean) => void;
  setIsDetailsDrawerOpen: (value: boolean) => void;
  setForwardDrawer: (value: boolean) => void;
  setTableDrawer: (value: boolean) => void;
  handleCloseModal: () => void;
  handleConfirm: () => void;
  handleCancel: () => void;
  drawerValues: {
    title: string;
    type: string;
  };
  cancelationStep: number;
}
const NotificationOperationsSections = ({
  selectedRows,
  isModalOpen,
  isDrawerOpen,
  setIsDrawerOpen,
  isDetailsDrawerOpen,
  setIsDetailsDrawerOpen,
  handleCloseModal,
  handleConfirm,
  handleCancel,
  cancelationStep,
  drawerValues,
  setForwardDrawer,
  setTableDrawer,
  tableDrawer,
  forwardDrawer,
}: OperationsSectionProps) => {
  return (
    <>
      <NotificationModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        title={"Bildirimi İptal Et"}
        onConfirm={handleConfirm}
        onCancel={handleCancel}
        submitButtonText="Onayla"
        cancelButtonText="Vazgeç"
        footerType="confirmationNotif"
      >
        <NotificationCancelation
          selectedRows={selectedRows}
          cancelationStep={cancelationStep}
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
        data={outageOperationData}
        columns={outageOperationColumns}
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
      />{" "}
    </>
  );
};

export default NotificationOperationsSections;
