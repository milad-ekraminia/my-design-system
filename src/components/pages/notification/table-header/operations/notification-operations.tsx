import { ListSvg } from "@/assets/icons/list-svg";
import { Button } from "@/components/ui/button/button";
import { DropdownWrapper } from "@/components/ui/dropdown/dropdown-wrapper/drop-down-wrapper";

import NotificationOperationsContent from "./notification-operations-content";
import NotificationOperationsSections from "./notification-operations-sections";
import { useNotificationOperations } from "@/hooks/use-notification-action";

interface OperationsProps {
  selectedRows?: number[];
}
export const NotificationOperations = ({
  selectedRows = [],
}: OperationsProps) => {
  const {
    isDropdownOpen,
    isModalOpen,
    isDrawerOpen,
    isDetailsDrawerOpen,
    tableDrawer,
    forwardDrawer,
    drawerValues,
    cancelationStep,
    toggleDropdown,
    handleCancel,
    handleCloseModal,
    handleConfirm,
    optionsHandler,
    setIsDrawerOpen,
    setIsDetailsDrawerOpen,
    setTableDrawer,
    setForwardDrawer,
  } = useNotificationOperations();
  return (
    <>
      <DropdownWrapper
        title={
          <div className="operation-title">
            <span className="">Operasyonlar</span>
            <div className="operation-title-amount">
              {selectedRows.length > 0 ? selectedRows.length : ""} Bildirim
            </div>
          </div>
        }
        toggleBtn={
          <Button onClick={() => {}} variant="secondary" leftIcon={<ListSvg />}>
            <span className="">Operasyonlar</span>
          </Button>
        }
        closeButton={true}
        leftOffset="-100px"
      >
        <NotificationOperationsContent
          optionsHandler={optionsHandler}
          selectedRows={selectedRows}
          toggleDropdown={toggleDropdown}
          isDropdownOpen={isDropdownOpen}
        />
      </DropdownWrapper>
      <NotificationOperationsSections
        selectedRows={selectedRows}
        isModalOpen={isModalOpen}
        isDrawerOpen={isDrawerOpen}
        isDetailsDrawerOpen={isDetailsDrawerOpen}
        tableDrawer={tableDrawer}
        forwardDrawer={forwardDrawer}
        drawerValues={drawerValues}
        setIsDrawerOpen={setIsDrawerOpen}
        setIsDetailsDrawerOpen={setIsDetailsDrawerOpen}
        setTableDrawer={setTableDrawer}
        setForwardDrawer={setForwardDrawer}
        cancelationStep={cancelationStep}
        handleCancel={handleCancel}
        handleConfirm={handleConfirm}
        handleCloseModal={handleCloseModal}
      />
    </>
  );
};
