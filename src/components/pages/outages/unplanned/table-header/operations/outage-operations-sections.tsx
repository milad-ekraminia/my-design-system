import Drawer from "@/components/ui/drawer/drawer";
import { NotificationModal } from "@/components/ui/notification/notification-modal/notification-modal";
import TreeChart from "@/components/ui/tree-chart/tree-chart";

import { JSX, useState } from "react";
import CancelNotification from "../../../shared/operations/cancel-notification";
import { DetailDrawerWrapper } from "./details/details-drawer-wrapper";
import { CreateUnplannedOutage as NotificationCreateUnplannedOutageForm } from "@/components/pages/notification/table-header/operations/craete-unplanned-outage";
import ArchiveOutage from "../../../shared/operations/archive-outage";
import { EnergizeDrawer } from "../../../shared/operations/energize-drawer";
import { useEnergizeInterruption } from "@/hooks/outage/use-energize-interruption";

interface OperationsSectionProps {
  selectedRows: number[];
  isModalOpen: boolean;
  isDrawerOpen: boolean;
  treeChartModal: boolean;
  drawerValues: {
    title: string;
    type: string;
    formType: string;
  };
  modalValues: {
    title: string;
    type: string;
    text: JSX.Element | null;
    description: string;
  };
  modalSize: "lg" | "full";
  cancelationStep: number;
  setIsDrawerOpen: (value: boolean) => void;
  handleCloseModal: () => void;
  handleConfirm: ({
    chosenRows,
    formValues,
    onSuccess,
  }: {
    chosenRows: number[];
    formValues: { reason: number; description: string };
    onSuccess?: any;
  }) => void;
  handleCancel: () => void;
  modalSizeHanlder: () => void;
  closeDrawer: () => void;
  outageData: any;
}

const unPlannedOutageKeys = [
  ["activeUnplannedOutage"],
  ["energizedOutage"],
  ["archiveOutageCount"],
  ["outages"],
];

const OutageOperationSections = ({
  selectedRows,
  isModalOpen,
  isDrawerOpen,
  modalSize,
  drawerValues,
  modalValues,
  treeChartModal,
  cancelationStep,
  setIsDrawerOpen,
  handleCloseModal,
  handleConfirm,
  handleCancel,
  modalSizeHanlder,
  closeDrawer,
  outageData,
}: OperationsSectionProps) => {
  const [formValues, setFormValues] = useState({
    reason: -1,
    description: "",
  });
  const [chosenRows, setChosenRows] = useState<number[]>([]);
  const handleSubmitForm = () => {
    handleConfirm({
      chosenRows: selectedRows,
      formValues,
      onSuccess: () => {
        setFormValues({
          reason: -1,
          description: "",
        });
      },
    });
  };

  return (
    <>
      {modalValues?.type == "cancel-notif" ||
      modalValues?.type == "planned-outage" ? (
        <NotificationModal
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          title={modalValues.title}
          onConfirm={() => {
            handleSubmitForm();
          }}
          onCancel={handleCancel}
          submitButtonText={"Onayla"}
          cancelButtonText="Vazgeç"
          footerType="confirmationNotif"
          modalSize="md"
        >
          <CancelNotification
            modalValues={modalValues}
            cancelationStep={cancelationStep}
            handleCloseModal={handleCloseModal}
            formValues={formValues}
            setFormValues={setFormValues}
            chosenRows={chosenRows}
            setChosenRows={setChosenRows}
          />
        </NotificationModal>
      ) : null}
      {/* archive  */}
      {modalValues?.type == "archive-notif" ? (
        <ArchiveOutage
          selectedRows={selectedRows}
          modalValues={modalValues}
          outageData={outageData}
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          title={modalValues.title}
          onCancel={handleCancel}
          idKey="outageId"
          invalidateKeys={unPlannedOutageKeys}
          tableName="unPlannedOutageArchive"
        />
      ) : null}
      {/* create outage drawer form */}
      {drawerValues?.formType == "plansız" ? (
        <NotificationCreateUnplannedOutageForm
          drawerValues={drawerValues}
          onClose={() => {
            setIsDrawerOpen(false);
          }}
          isOpen={isDrawerOpen}
          selectedRows={[]}
        />
      ) : null}
      {/* energize drawer */}
      {drawerValues?.type == "energy" ? (
        <EnergizeDrawer
          isDrawerOpen={isDrawerOpen}
          setIsDrawerOpen={setIsDrawerOpen}
          drawerValues={drawerValues}
          selectedRows={selectedRows}
          outageData={outageData}
          idKey="outageId"
          useMutationHook={useEnergizeInterruption}
          invalidateKeys={[
            ["activeUnplannedOutage"],
            ["energizedOutage"],
            ["archiveOutageCount"],
            ["outages"],
          ]}
        />
      ) : null}
      {/* detail drawer */}
      {drawerValues?.type == "data" ? (
        <DetailDrawerWrapper
          selectedRows={selectedRows}
          isDrawerOpen={isDrawerOpen}
          closeDrawer={() => {
            setIsDrawerOpen(false);
          }}
        />
      ) : null}
      {/* tree chart */}
      <Drawer
        isOpen={treeChartModal}
        onClose={closeDrawer}
        hasFooter={false}
        size={modalSize}
        hasHeader={false}
      >
        {treeChartModal ? (
          <TreeChart
            title="Tek Hat Gösterimi"
            selectedRows={selectedRows}
            modalSizeHanlder={modalSizeHanlder}
            outageData={outageData}
          />
        ) : null}
      </Drawer>
    </>
  );
};

export default OutageOperationSections;
