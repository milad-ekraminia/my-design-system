import { NotificationModal } from "@/components/ui/notification/notification-modal/notification-modal";
import { useOutages } from "@/hooks/outage";
import { openDrawer } from "@/store/app/drawer-slice";
import { useState } from "react";
import { useDispatch } from "react-redux";
import DetailsDrawer from "./details-drawer";
import { DrawerForms } from "./drawer-forms";
import { DrawerTable } from "./drawer-table";
import ForwardNotification from "./forward-notification-drawer";
import NotificationCancelation from "./notification-cancelation";
import { SeperateInterruption } from "./seperate-interruption";
import { useTranslation } from "react-i18next";
import { assignInterupttionColumns } from "@/helpers/data/assign-interruption-columns";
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
  const dispatch = useDispatch();
  const [chosenRows, setChosenRows] = useState<number[]>([]);
  const [formValues, setFormValues] = useState({
    reason: -1,
    description: "",
  });
  const [currentPage, setCurrentPage] = useState(0);
  const [pageSize, setPageSize] = useState(10);
  const { t } = useTranslation();

  const outageRow = () => {
    let outageId;
    if (selectedRows.length == 1) {
      outageId = notifData?.find(
        (item: any) => item.notificationId === selectedRows[0]
      );
    }
    return outageId;
  };

  const handleRowClick = (rowData: number) => {
    dispatch(
      openDrawer({
        title: "TBC524",
        type: "outage",
        id: rowData,
        rowData: outageRow(),
      })
    );
  };
  const assignInterruptionColumns = assignInterupttionColumns(
    handleRowClick,
    t
  );
  const appliedFilter = [
    {
      key: "status",
      value: "1",
      filterType: "equals",
    },
  ];
  const { data, isLoading } = useOutages(currentPage, pageSize, appliedFilter);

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
      {drawerValues?.type == "plansız" ? (
        <DrawerForms
          drawerValues={drawerValues}
          onClose={() => {
            setIsDrawerOpen(false);
          }}
          isOpen={isDrawerOpen}
          data={notifData}
          selectedRows={selectedRows}
        />
      ) : null}
      <DrawerTable
        onClose={() => {
          setTableDrawer(false);
        }}
        isOpen={tableDrawer}
        data={data?.data?.items ?? []}
        columns={assignInterruptionColumns}
        drawerValues={drawerValues}
        hasPagination={data?.totalPages > 10}
        pageChangeHanlder={(page: number) => setCurrentPage(page)}
        currentPage={currentPage}
        totalPagesProp={data?.totalPages}
        pageSize={pageSize}
        setPageSize={setPageSize}
        isLoading={isLoading}
        selectedRows={selectedRows}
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
