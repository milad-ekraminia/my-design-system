import Drawer from "@/components/ui/drawer/drawer";
import { NotificationModal } from "@/components/ui/notification/notification-modal/notification-modal";
import TreeChart from "@/components/ui/tree-chart/tree-chart";

import { JSX, useState } from "react";
import { CreatePlannedOutageForm } from "./create-planned-outage";
import { DetailDrawerWrapper } from "./details-drawer-wrapper";
import { CreateUnplannedOutage as NotificationCreateUnplannedOutageForm } from "@/components/pages/notification/table-header/operations/create-unplanned-outage.tsx/create-unplanned-outage";
import CancelNotification from "../../../shared/operations/cancel-notification";
import { usePlannedEnergizeInterruption } from "@/hooks/outage/planned-outage/use-planned-energize-interruption";
import { EnergizeDrawer } from "../../../shared/operations/energize-drawer";
import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";
import * as yup from "yup";
import { SendApprovedSms } from "../../awaiting/operations/send-approved-sms";
import { PlannedArchiveOutage } from "../../approved/operations/planned-archive-outage";
import { PlannedUnArchiveOutage } from "../../approved/operations/planned-unArchive-outage";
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
    value?:any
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
    formValues?: { reason: number; description?: string };
    onSuccess?: any;
  }) => void;
  handleCancel: () => void;
  modalSizeHanlder: () => void;
  closeDrawer: () => void;
  outageData: any;
}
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
  const schema = yup.object({
    reason: yup.number().min(0, "İptal nedeni zorunludur"),
    description: yup.string().optional(),
  });

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      reason: -1,
      description: "",
    },
  });
  const [chosenRows, setChosenRows] = useState<number[]>([]);

          console.log(
            "🚀 ~ OutageOperationSections ~ isModalOpen:",
            isModalOpen,
            modalValues);
  return (
    <>
      {/* confirm or delete planned awaiting outage */}
      {modalValues?.type == "cancel-notif" ||
      modalValues?.type == "planned-outage" ? (
        <NotificationModal
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          title={modalValues.title}
          onConfirm={
            cancelationStep === 0
              ? () =>
                  handleConfirm({
                    chosenRows: selectedRows,
                    formValues: undefined,
                  }) // just move to step 1
              : handleSubmit((values) => {
                  if (values.reason === undefined) return; // guard
                  handleConfirm({
                    chosenRows: selectedRows,
                    formValues: values as {
                      reason: number;
                      description?: string;
                    },
                    onSuccess: () => {
                      reset({
                        reason: -1,
                        description: "",
                      });
                    },
                  });
                })
          }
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
            control={control}
            errors={errors}
            chosenRows={chosenRows}
            setChosenRows={setChosenRows}
          />
        </NotificationModal>
      ) : null}
      {/* archive outage */}
      {modalValues?.type == "archive-notif" ? (
        <PlannedArchiveOutage
          selectedRows={selectedRows}
          modalValues={modalValues}
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          title={modalValues.title}
          onCancel={handleCancel}
          invalidateKeys={[["approvedPlannedoutages"]]}
          tableName="plannedOutageArchive"
        />
      ) : null}
      {modalValues?.type == "un-archive-notif" ? (
        <PlannedUnArchiveOutage
          selectedRows={selectedRows}
          modalValues={modalValues}
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          title={modalValues.title}
          onCancel={handleCancel}
          invalidateKeys={[["approvedPlannedoutages"]]}
          tableName="plannedOutageArchive"
        />
      ) : null}

      {/* create planned outage */}
      <NotificationCreateUnplannedOutageForm
        drawerValues={drawerValues}
        onClose={() => {
          setIsDrawerOpen(false);
        }}
        isOpen={drawerValues?.formType == "plansiz" && isDrawerOpen}
      />
      {/* energize drawer */}
      <EnergizeDrawer
        isDrawerOpen={drawerValues?.type == "energy" && isDrawerOpen}
        setIsDrawerOpen={setIsDrawerOpen}
        drawerValues={drawerValues}
        selectedRows={selectedRows}
        outageData={outageData}
        idKey="plannedOutageId"
        useMutationHook={usePlannedEnergizeInterruption}
        invalidateKeys={[
          ["awaitingPlannedoutages"],
          ["approvedPlannedoutages"],
          ["GetPlannedStatusCountOne"],
          ["GetPlannedStatusCountTwo"],
          ["GetPlannedStatusCountThree"],
        ]}
      />

      {/* create unplanned outage form  */}
      <CreatePlannedOutageForm
        drawerValues={drawerValues}
        onClose={() => {
          setIsDrawerOpen(false);
        }}
        isOpen={drawerValues?.formType == "planlı" && isDrawerOpen}
        data={outageData}
        selectedRows={selectedRows}
      />
      {/* detail drawer */}
      <DetailDrawerWrapper
        selectedRows={selectedRows}
        isDrawerOpen={drawerValues?.type == "data" && isDrawerOpen}
        closeDrawer={() => {
          setIsDrawerOpen(false);
        }}
      />
      {/* tree drawer */}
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
      {modalValues?.type == "planned-outage-sms" ? (
        <SendApprovedSms
          modalValues={modalValues}
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          title={modalValues.title}
          onCancel={handleCancel}
        />
      ) : null}
    </>
  );
};

export default OutageOperationSections;
