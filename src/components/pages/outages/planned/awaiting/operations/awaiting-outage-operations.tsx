import { ListSvg } from "@/assets/icons/list-svg";
import { Button } from "@/components/ui/button/button";
import { DropdownWrapper } from "@/components/ui/dropdown/dropdown-wrapper/drop-down-wrapper";

import OutageOperationSections from "../../shared/operations/outage-operations-sections";
import AwaitingOutageOperationContent from "./awaiting-outage-operation-content";
import { JSX } from "react";

interface OperationsProps {
  selectedRows?: number[];
  outageData: any;
  optionsHandler: (type: string, selectedRows?: number[]) => void;
  setIsDrawerOpen: React.Dispatch<React.SetStateAction<boolean>>;
  setDrawerValues: React.Dispatch<
    React.SetStateAction<{
      title: string;
      type: string;
      formType: string;
      description?: string;
    }>
  >;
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
    value?: any;
  };
  modalSize: "lg" | "full";
  cancelationStep: number;
  handleCloseModal: () => void;
  handleConfirm: ({
    chosenRows,
    formValues,
    onSuccess,
  }: {
    chosenRows: number[];
    formValues?: { reason?: number; description?: string };
    onSuccess?: any;
  }) => void;
  handleCancel: () => void;
  modalSizeHanlder: () => void;
  closeDrawer: () => void;
  plannedOutageConfirmPending?: boolean;
}
export const AwaitingOutageOperations = ({
  selectedRows = [],
  outageData,
  optionsHandler,
  setDrawerValues,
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
  plannedOutageConfirmPending=false,
}: OperationsProps) => {
  return (
    <>
      <DropdownWrapper
        title={
          <div className="operation-title">
            <span>Operasyonlar</span>
            <div className="operation-title-amount">
              {selectedRows?.length > 0 ? selectedRows?.length : ""} Kesinti
            </div>
          </div>
        }
        toggleBtn={
          <Button onClick={() => {}} variant="secondary" leftIcon={<ListSvg />}>
            <span>Operasyonlar</span>
          </Button>
        }
        closeButton={true}
        leftOffset="-100px"
      >
        <AwaitingOutageOperationContent
          optionsHandler={optionsHandler}
          selectedRows={selectedRows}
          setDrawerValues={setDrawerValues}
          setIsDrawerOpen={setIsDrawerOpen}
          isDrawerOpen={isDrawerOpen}
        />
      </DropdownWrapper>
      <OutageOperationSections
        selectedRows={selectedRows}
        isModalOpen={isModalOpen}
        isDrawerOpen={isDrawerOpen}
        treeChartModal={treeChartModal}
        drawerValues={drawerValues}
        modalValues={modalValues}
        modalSize={modalSize}
        setIsDrawerOpen={setIsDrawerOpen}
        handleCloseModal={handleCloseModal}
        handleConfirm={handleConfirm}
        handleCancel={handleCancel}
        modalSizeHanlder={modalSizeHanlder}
        closeDrawer={closeDrawer}
        cancelationStep={cancelationStep}
        outageData={outageData}
        plannedOutageConfirmPending={plannedOutageConfirmPending}
      />
    </>
  );
};
