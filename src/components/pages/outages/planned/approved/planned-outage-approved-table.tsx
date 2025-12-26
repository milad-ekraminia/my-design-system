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
import { usePlannedApprovedOutages } from "@/hooks/outage/planned-outage";
import { plannedOutageAwaitingColumns } from "@/helpers/data/outage-awating-planned-outage-column";
import { setOrder, setSelected } from "@/store/app/columns-slice";
import { useContextMenu } from "@/hooks/use-context-menu";
import { useTableColumns } from "@/hooks/use-table-columns";
import { useTableLogic } from "@/hooks/use-table-logic";
import OutageTableHeader from "../shared/outage-table-header";
import ApprovedOutageOperationContent from "./operations/approved-outage-operation-content";
import OutageOperationSections from "../shared/operations/outage-operations-sections";
import { GlobalTableHeader } from "@/components/ui/global-header/global-header";
import { usePermissions } from "@/hooks/permissions/use-permissions";
import { PLANNED_APPROVED_OUTAGES_OPERATIONS_PERMISSIONS_ARRAY } from "@/helpers/permissions/outages/planned";

const PlannedOutageApprovedTable = () => {
  const { hasAnyPermission } = usePermissions();
  const dispatch = useDispatch();
  const { t } = useTranslation();
  const tableName = "plannedOutageApproved";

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
    fetchHook: usePlannedApprovedOutages,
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
    setIsDrawerOpen,
  } = useOutageActions("approved", setSelectedRows);
  useEffect(() => {
    setRefetchCallback(refetch);
  }, [refetch]);
  const handleRowClick = (rowData: any) => {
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
    handleRowClick,
    t,
    tempFilters,
    setFilter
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
      PLANNED_APPROVED_OUTAGES_OPERATIONS_PERMISSIONS_ARRAY
    );
  }, [hasAnyPermission]);
  return (
    <>
      <div
        style={{ gridColumn: "span 12" }}
        className="outage-main-table approved-table"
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
          maxHeight={"600px"}
          isLoading={isLoading || isPending}
          headerChildren={
            <GlobalTableHeader
              title="Planlı Kesintiler"
              actions={
                <OutageTableHeader
                  selectedRows={selectedRows}
                  setSelectedColumnKeys={setSelectedColumnKeys}
                  selectedColumnKeys={selectedColumnKeys}
                  columnOrder={columnOrder}
                  setColumnOrder={setColumnOrder}
                  outageData={data?.items ?? []}
                  onFilterClear={tableWholeFilterClear}
                  direction={"up"}
                  outageColumns={allColumns}
                  type={"approved"}
                  appliedFilters={appliedFilters}
                  approvedShowOperations={hasOperationsPermission}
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
            <ApprovedOutageOperationContent
              optionsHandler={optionsHandler}
              selectedRows={selectedRows}
              outageData={data?.items ?? []}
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
      />
    </>
  );
};

export default PlannedOutageApprovedTable;
