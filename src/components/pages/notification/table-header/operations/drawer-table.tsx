import Drawer from "@/components/ui/drawer/drawer";
import { NotificationModal } from "@/components/ui/notification/notification-modal/notification-modal";
import Table from "@/components/ui/Table/table";
import { openDrawer } from "@/store/app/drawer-slice";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import InteruptionsNotification from "./interuptions-notification";
import {
  useAssignToInterruption,
  useAssignToInterruptionPost,
} from "@/hooks/notifications";
import { Loader } from "@/components/ui/loader/loader";
import { useToast } from "@/providers/toast-provider";
import { useQueryClient } from "@tanstack/react-query";
import { useTableColumns } from "@/hooks/use-table-columns";
import { useOutages } from "@/hooks/outage";
import { OutageItemType } from "@/types/components/pages/outage";
import { useTableLogic } from "@/hooks/use-table-logic";
import { useTableFilters } from "@/hooks/use-table-filters";
import { setTableFilters } from "@/store/app/filter-slice";
import { assignInterupttionColumns } from "@/helpers/data/assign-interruption-columns";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button/button";
import { ClearSvg } from "@/assets/icons/clear-svg";
interface DrawerProps {
  isOpen: boolean;
  onClose: () => void;
  selectedRows: any;
  drawerValues?: {
    title: string;
    type: string;
  };
}

export const DrawerTable = ({
  isOpen,
  onClose,
  drawerValues = {
    title: "",
    type: "",
  },
  selectedRows,
}: DrawerProps) => {
  const tableName = "assignToInterruptionTableDrawer";
  const { t } = useTranslation();

  const queryClient = useQueryClient();

  const handleRowClick = (rowData: number) => {
    dispatch(
      openDrawer({
        title: "TBC524",
        type: "outage",
        id: rowData,
        rowData,
      })
    );
  };
  const {
    filters: appliedFilters,
    setFilter: onFilterChange,
    clearFilters: onFilterClear,
    removeFilterByKey,
    setRefetchCallback,
  } = useTableFilters(tableName);

  const {
    data,
    isLoading,
    refetch,
    page,
    setPage,
    pageSize,
    setPageSize,
    tempFilters,
    setFilter,
    removeTempFilterByKey,
    sort,
    setSort,
    tableWholeFilterClear,
  } = useTableLogic<OutageItemType>({
    removeFilterByKey,
    onFilterClear,
    appliedFilters,
    fetchHook: useOutages,
    getRowId: (item) => item.outageId,
  });
  const { columnOrder, setColumnOrder, effectiveColumns } = useTableColumns({
    tableName: "unplannedOutage",
    allColumns: assignInterupttionColumns(
      handleRowClick,
      t,
      tempFilters,
      setFilter
    ),
  });
  // const assignInterruptionColumns = assignInterupttionColumns(
  //   handleRowClick,
  //   t
  // );

  useEffect(() => {
    setRefetchCallback(refetch);
  }, [refetch]);
  const { showToast } = useToast();
  const [chosenValue, setChosenValue] = useState<number>();
  const [showNotificationModal, setShowNotificationModal] = useState(false);
  const submitHandler = () => {
    setShowNotificationModal(true);
  };
  const handleCancel = () => {
    setShowNotificationModal(false);
  };

  const handleCloseModal = () => {
    setShowNotificationModal(false);
  };
  const assignToInterruptionMutation = useAssignToInterruptionPost();

  const handleConfirm = () => {
    assignToInterruptionMutation?.mutate(
      {
        outageId: chosenValue as number,
        notificationsId: selectedRows,
      },
      {
        onSuccess: () => {
          showToast("İşleminiz başarıyla gerçekleştirilmiştir.", "success");
          queryClient.invalidateQueries({ queryKey: ["NotificationGrid"] });

          setShowNotificationModal(false);
          onClose();
        },
        onError: () => {
          showToast("İşlem Başarısız", "error");
          onClose();
          setShowNotificationModal(false);
        },
      }
    );
  };

  const dispatch = useDispatch();
  const idClickHandler = (type: string, item: any) => {
    handleCloseModal();
    // TODO add rowDAta
    dispatch(openDrawer({ title: "TBC524", type, id: item, rowData: {} }));
  };
  const {
    data: assignModalData,
    isLoading: assignModalLoading,
    isPending: assignModalPending,
  } = useAssignToInterruption({
    notificationsId: selectedRows,
    outageId: chosenValue,
  });
  const notifText = (
    <span className="interuptions-notification__title">
      <span>Seçtiğiniz</span>
      {selectedRows?.length > 0
        ? selectedRows?.map((item: number, index: number) => (
            <span key={item} className="interuptions-notification__title-items">
              <button
                className="item-id"
                onClick={() => {
                  idClickHandler("notification", item);
                }}
              >
                {item}
              </button>
              {index < selectedRows.length - 1 && <span>, </span>}
            </span>
          ))
        : null}
      <span>numaralı bildirim</span>
      <button
        className="item-id"
        onClick={() => {
          idClickHandler("outage", chosenValue);
        }}
      >
        {chosenValue}
      </button>{" "}
      <span>numaralı kesintiye </span>
      <span>bağlanacaktır.</span>
      <span> Onaylıyor musunuz?</span>
    </span>
  );

  const ataNoDataText = (
    <span className="interuptions-notification__title">
      <span>Seçtiğiniz</span>
      {selectedRows?.length > 0
        ? selectedRows?.map((item: number, index: number) => (
            <span key={item} className="interuptions-notification__title-items">
              <button
                className="item-id"
                onClick={() => {
                  idClickHandler("notification", item);
                }}
              >
                {item}
              </button>
              {index < selectedRows.length - 1 && <span>, </span>}
            </span>
          ))
        : null}
      <span>numaralı bildirim</span>
      <button
        className="item-id"
        onClick={() => {
          idClickHandler("outage", chosenValue);
        }}
      >
        {chosenValue}
      </button>
      <span>numaralı kesinti aynı</span>
      <span> hiyerarşide değildir.</span>
      <span>Bu bildirim bu kesintiye bağlanamaz.</span>
    </span>
  );
  const isOutageAssignable = !assignModalData?.inconsistentList?.length;

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
    setChosenValue(undefined);
    refetch();
  };

  const handleSortChange = (field: string, direction: "Asc" | "Desc") => {
    setSort({ field, direction });
    setPage(0);
  };

  const handlePerPageChange = (newSize: any) => {
    setPageSize(newSize);
  };

  const onFilterSubmit = () => {
    dispatch(setTableFilters({ table: tableName, filters: tempFilters }));
    setPage(0);
  };

  return (
    <>
      {drawerValues?.type == "ata" ? (
        <Drawer
          isOpen={isOpen}
          onClose={onClose}
          onSubmit={submitHandler}
          title={drawerValues?.title}
          size="lg"
        >
          <div className="notification-interuptions-drawer-table">
            <div className="notification-interuptions-drawer-table__header">
              <span className="notification-interuptions-drawer-table__header-title">
                Aktif Kesintiler
              </span>
              <Button
                variant="secondary-color"
                onClick={tableWholeFilterClear}
                leftIcon={
                  <ClearSvg
                    stroke={appliedFilters?.length < 1 ? "#98A2B3" : undefined}
                  />
                }
                disabled={appliedFilters?.length < 1}
              >
                {appliedFilters?.length < 1 ? "" : "Tüm Filtreleri Temizle"}
              </Button>
            </div>
            <Table
              data={data?.data?.items ?? []}
              columns={effectiveColumns}
              isLoading={isLoading}
              renderLoading={() => <Loader />}
              maxHeight="600px"
              hasRadio
              selectedItem={chosenValue}
              setRadioSelect={setChosenValue}
              pageChangeHanlder={handlePageChange}
              currentPage={page}
              totalPagesProp={data?.totalPages}
              pageSize={pageSize}
              setPageSize={handlePerPageChange}
              idKey={drawerValues?.type == "ata" ? "outageId" : undefined}
              columnOrder={columnOrder}
              setColumnOrder={setColumnOrder}
              appliedFilters={appliedFilters}
              onFilterChange={onFilterChange}
              onFilterSubmit={onFilterSubmit}
              onFilterClear={onFilterClear}
              removeFilterByKey={removeTempFilterByKey}
              onSortChange={handleSortChange}
              currentSort={sort}
              totalCount={data?.data?.totalCount}
            />
          </div>
        </Drawer>
      ) : null}
      <NotificationModal
        isOpen={showNotificationModal}
        onClose={handleCloseModal}
        title={drawerValues?.title}
        onConfirm={isOutageAssignable ? handleConfirm : handleCancel}
        onCancel={handleCancel}
        submitButtonText={isOutageAssignable ? "Onayla" : "Kapat"}
        cancelButtonText="Vazgeç"
        footerType="confirmationNotif"
        disabled={!assignModalData || assignModalLoading || assignModalPending}
      >
        <InteruptionsNotification
          text={isOutageAssignable ? notifText : ataNoDataText}
          data={assignModalData}
          isLoading={assignModalLoading || assignModalPending}
        />
      </NotificationModal>
    </>
  );
};
