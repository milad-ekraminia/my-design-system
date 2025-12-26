import { Loader } from "@/components/ui/loader/loader";
import Table from "@/components/ui/Table/table";
import { useOutageActions } from "@/hooks/use-outage-actions";
import { openDrawer } from "@/store/app/drawer-slice";
import { useEffect, useMemo } from "react";
import { useDispatch } from "react-redux";
import "../planned-outage.scss";

import { useTranslation } from "react-i18next";
import { useTableFilters } from "@/hooks/use-table-filters";
import { setTableFilters } from "@/store/app/filter-slice";
import { usePlannedAwaitingOutages } from "@/hooks/outage/planned-outage";
import { plannedOutageAwaitingColumns } from "@/helpers/data/outage-awating-planned-outage-column";
import { setOrder, setSelected } from "@/store/app/columns-slice";
import { useTableLogic } from "@/hooks/use-table-logic";
import { useContextMenu } from "@/hooks/use-context-menu";
import { useTableColumns } from "@/hooks/use-table-columns";
import OutageTableHeader from "../shared/outage-table-header";
import AwaitingOutageOperationContent from "./operations/awaiting-outage-operation-content";
import OutageOperationSections from "../shared/operations/outage-operations-sections";
import { GlobalTableHeader } from "@/components/ui/global-header/global-header";
import { usePermissions } from "@/hooks/permissions/use-permissions";
import { PLANNED_Waiting_OUTAGES_OPERATIONS_PERMISSIONS_ARRAY } from "@/helpers/permissions/outages/planned";

const PlannedOutageWaitingTable = () => {
    const { hasAnyPermission } = usePermissions();

  const dispatch = useDispatch();
  const { t } = useTranslation();
  const tableName = "plannedOutageAwaiting";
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
    isPending,
    refetch,
    selectedRows,
    toggleSelectRow,
    setSelectedRows,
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
  } = useTableLogic<any>({
    removeFilterByKey,
    onFilterClear,
    appliedFilters,
    fetchHook: usePlannedAwaitingOutages,
    getRowId: (item) => item.plannedOutageId,
  });
  const {
    isModalOpen,
    treeChartModal,
    modalSize,
    cancelationStep,
    modalValues,
    isDrawerOpen,
    drawerValues,
    closeDrawer,
    modalSizeHanlder,
    handleCancel,
    handleCloseModal,
    handleConfirm,
    optionsHandler,
    setDrawerValues,
    setIsDrawerOpen,
    plannedOutageConfirmPending,
  } = useOutageActions("awaiting", setSelectedRows);
  const handleIdClick = (rowData: any) => {
    dispatch(
      openDrawer({
        title: "TBC524",
        type: "plannedOutage",
        id: rowData?.plannedOutageId,
        rowData,
      })
    );
  };
  const { contextMenu, contextMenuRef, openContextMenu, closeContextMenu } =
    useContextMenu({ selectedRows, setSelectedRows });
  const allColumns = plannedOutageAwaitingColumns(
    handleIdClick,
    t,
    tempFilters,
    setFilter,
    true
  );
  const {
    selectedColumnKeys,
    setSelectedColumnKeys,
    columnOrder,
    setColumnOrder,
    effectiveColumns,
  } = useTableColumns({
    tableName: tableName,
    allColumns,
  });

  useEffect(() => {
    setRefetchCallback(refetch);
  }, [refetch]);
  useEffect(() => {
    dispatch(setOrder({ table: tableName, order: columnOrder }));
  }, [columnOrder]);

  useEffect(() => {
    dispatch(setSelected({ table: tableName, selected: selectedColumnKeys }));
  }, [selectedColumnKeys]);

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
    setSelectedRows([]);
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
    setPage(0); // reset page
  };

  const hasOperationsPermission = useMemo(() => {
    // Return false if none of the permissions are granted
    return hasAnyPermission(
      PLANNED_Waiting_OUTAGES_OPERATIONS_PERMISSIONS_ARRAY
    );
  }, [hasAnyPermission]);
  return (
    <>
      <div
        style={{ gridColumn: "span 12" }}
        className="outage-main-table awaiting-table"
        onContextMenu={openContextMenu}
        onClick={closeContextMenu}
        onKeyDown={(event) => {
          if (event.key === "Escape") closeContextMenu(event);
        }}
        onBlur={closeContextMenu}
      >
        <Table
          data={data?.items ?? []}
          columns={effectiveColumns}
          renderLoading={() => <Loader />}
          maxHeight="350px"
          isLoading={isLoading || isPending}
          headerChildren={
            <GlobalTableHeader
              title="Onay Bekleyen Planlı Kesintiler"
              actions={
                <OutageTableHeader
                  selectedRows={selectedRows}
                  setSelectedColumnKeys={setSelectedColumnKeys}
                  selectedColumnKeys={selectedColumnKeys}
                  columnOrder={columnOrder}
                  setColumnOrder={setColumnOrder}
                  outageData={data?.items ?? []}
                  onFilterClear={tableWholeFilterClear}
                  direction={"down"}
                  outageColumns={allColumns}
                  type={"awaiting"}
                  appliedFilters={appliedFilters}
                  awaitingShowOperations={hasOperationsPermission}
                  setDrawerValues={setDrawerValues}
                  setIsDrawerOpen={setIsDrawerOpen}
                  isDrawerOpen={isDrawerOpen}
                  isModalOpen={isModalOpen}
                  treeChartModal={treeChartModal}
                  drawerValues={drawerValues}
                  modalValues={modalValues}
                  modalSize={modalSize}
                  handleCloseModal={handleCloseModal}
                  handleConfirm={handleConfirm}
                  handleCancel={handleCancel}
                  modalSizeHanlder={modalSizeHanlder}
                  closeDrawer={closeDrawer}
                  cancelationStep={cancelationStep}
                  optionsHandler={optionsHandler}
                  plannedOutageConfirmPending={plannedOutageConfirmPending}
                />
              }
            />
          }
          selectRowsHandler={toggleSelectRow}
          hasCheckbox
          selectedRows={selectedRows}
          handleContextMenu={openContextMenu}
          idKey="plannedOutageId"
          totalPagesProp={data?.totalPages}
          pageChangeHanlder={handlePageChange}
          setCurrentPage={setPage}
          currentPage={page}
          appliedFilters={appliedFilters}
          onFilterChange={onFilterChange}
          onFilterSubmit={onFilterSubmit}
          onFilterClear={onFilterClear}
          removeFilterByKey={removeTempFilterByKey}
          totalCount={data?.totalCount}
          setPageSize={handlePerPageChange}
          pageSize={pageSize}
          currentSort={sort}
          onSortChange={handleSortChange}
          columnOrder={columnOrder}
          setColumnOrder={setColumnOrder}
        />
        {contextMenu && (
          <div
            style={{
              position: "absolute",
              top: contextMenu.y,
              left: contextMenu.x,
              background: "var(--bg-primary)",
              boxShadow: "0px 4px 6px rgba(0,0,0,0.1)",
              padding: "8px",
              zIndex: 1000,
              borderRadius: "12px",
              maxHeight: "420px",
              overflowY: "visible",
              minWidth: "330px",
            }}
            ref={contextMenuRef}
          >
            <AwaitingOutageOperationContent
              optionsHandler={optionsHandler}
              selectedRows={selectedRows}
              setDrawerValues={setDrawerValues}
              setIsDrawerOpen={setIsDrawerOpen}
              isDrawerOpen={isDrawerOpen}
            />
          </div>
        )}
      </div>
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
        outageData={data?.items ?? []}
        plannedOutageConfirmPending={plannedOutageConfirmPending}
      />
    </>
  );
};

export default PlannedOutageWaitingTable;
