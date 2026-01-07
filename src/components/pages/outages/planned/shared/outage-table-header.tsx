import { DownloadSvg } from "@/assets/icons/download-svg";
import { SettingSvg } from "@/assets/icons/setting-svg";
import { Button } from "@/components/ui/button/button";
import { DropdownWrapper } from "@/components/ui/dropdown/dropdown-wrapper/drop-down-wrapper";
import { AwaitingOutageOperations } from "../awaiting/operations/awaiting-outage-operations";
import { ApprovedOutageOperations } from "../approved/operations/approved-outage-operations";
import { ColumnSelector } from "@/components/ui/Table/columns-selector/columns-selector";
import { ClearSvg } from "@/assets/icons/clear-svg";
import { JSX } from "react";
interface OutageTableHeaderProps {
  selectedRows: number[];
  selectedColumnKeys: string[];
  setSelectedColumnKeys: React.Dispatch<React.SetStateAction<string[]>>;
  columnOrder: string[];
  setColumnOrder: React.Dispatch<React.SetStateAction<string[]>>;
  outageData: any;
  onFilterClear: any;
  direction: any;
  outageColumns: any;
  type: any;
  appliedFilters: any;
  awaitingShowOperations?: boolean;
  approvedShowOperations?: boolean;
  optionsHandler: (type: string, selectedRows?: number[]) => void;
  setIsDrawerOpen: React.Dispatch<React.SetStateAction<boolean>>;
  setDrawerValues?: React.Dispatch<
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
  plannedOutageConfirmPending?:boolean;
}
const OutageTableHeader = ({
  selectedRows,
  setSelectedColumnKeys,
  selectedColumnKeys,
  columnOrder,
  setColumnOrder,
  outageData,
  onFilterClear,
  direction,
  outageColumns,
  type,
  appliedFilters,
  awaitingShowOperations = true,
  approvedShowOperations = true,
  optionsHandler,
  setDrawerValues = () => {},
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
}: OutageTableHeaderProps) => {
  return (
    <>
      {appliedFilters?.length > 0 ? (
        <Button
          variant="secondary-color"
          onClick={onFilterClear}
          leftIcon={
            <ClearSvg
              stroke={appliedFilters?.length < 1 ? "#98A2B3" : undefined}
            />
          }
          disabled={appliedFilters?.length < 1}
        >
          {appliedFilters?.length < 1 ? "" : "Tüm Filtreleri Temizle"}
        </Button>
      ) : null}
      {type == "awaiting"
        ? awaitingShowOperations && (
            <AwaitingOutageOperations
              selectedRows={selectedRows}
              outageData={outageData}
              optionsHandler={optionsHandler}
              setDrawerValues={setDrawerValues}
              isModalOpen={isModalOpen}
              isDrawerOpen={isDrawerOpen}
              modalSize={modalSize}
              drawerValues={drawerValues}
              modalValues={modalValues}
              treeChartModal={treeChartModal}
              setIsDrawerOpen={setIsDrawerOpen}
              handleCloseModal={handleCloseModal}
              handleConfirm={handleConfirm}
              handleCancel={handleCancel}
              modalSizeHanlder={modalSizeHanlder}
              closeDrawer={closeDrawer}
              cancelationStep={cancelationStep}
              plannedOutageConfirmPending={plannedOutageConfirmPending}
            />
          )
        : approvedShowOperations && (
            <ApprovedOutageOperations
              plannedOutageConfirmPending={plannedOutageConfirmPending}
              selectedRows={selectedRows}
              outageData={outageData}
              optionsHandler={optionsHandler}
              isModalOpen={isModalOpen}
              isDrawerOpen={isDrawerOpen}
              modalSize={modalSize}
              drawerValues={drawerValues}
              modalValues={modalValues}
              treeChartModal={treeChartModal}
              setIsDrawerOpen={setIsDrawerOpen}
              handleCloseModal={handleCloseModal}
              handleConfirm={handleConfirm}
              handleCancel={handleCancel}
              modalSizeHanlder={modalSizeHanlder}
              closeDrawer={closeDrawer}
              cancelationStep={cancelationStep}
            />
          )}
      <Button
        variant="secondary"
        onClick={() => {}}
        leftIcon={<DownloadSvg stroke="var(--button-secondary-fg)" />}
      />
      <DropdownWrapper
        title="Listelenecek Sütunlar"
        toggleBtn={<Button leftIcon={<SettingSvg />} variant="secondary" />}
        closeButton={true}
        leftOffset="-280px"
        direction={direction}
      >
        <ColumnSelector
          columns={outageColumns}
          selectedKeys={selectedColumnKeys}
          setSelectedKeys={setSelectedColumnKeys}
          columnOrder={columnOrder}
          setColumnOrder={setColumnOrder}
        />
      </DropdownWrapper>
    </>
  );
};

export default OutageTableHeader;
