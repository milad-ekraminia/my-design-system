import { Loader } from "@/components/ui/loader/loader";
import Table from "@/components/ui/Table/table";
import { useOutageActions } from "@/hooks/use-outage-actions";
import { openDrawer } from "@/store/app/drawer-slice";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import "./planned-outage.scss";
import OutageOperationSections from "./table-header/operations/outage-operations-sections";
import OutageTableHeader from "./table-header/outage-table-header";
import { useTranslation } from "react-i18next";
import { useTableFilters } from "@/hooks/use-table-filters";
import { setTableFilters } from "@/store/app/filter-slice";
import { usePlannedApprovedOutages } from "@/hooks/planned-outage";
import { plannedOutageAwaitingColumns } from "@/helpers/data/outage-awating-planned-outage-column";
import ApprovedOutageOperationContent from "./table-header/operations/approved-outage-operation-content";
import { setOrder, setSelected } from "@/store/app/columns-slice";
import { useContextMenu } from "@/hooks/use-context-menu";
import { useTableColumns } from "@/hooks/use-table-columns";
import { useTableLogic } from "@/hooks/use-table-logic";

const PlannedOutageApprovedTable = () => {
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
    dataFormat: "responseList",
  });
  const {
    isModalOpen,
    treeChartModal,
    modalSize,
    cancelationStep,
    modalValues,
    isDrawerOpen,
    drawerValues,
    tableDrawer,
    closeDrawer,
    modalSizeHanlder,
    handleCancel,
    handleCloseModal,
    handleConfirm,
    optionsHandler,
    setTableDrawer,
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

  return (
    <>
      <div
        style={{ gridColumn: "span 12" }}
        className="outage-main-table"
        onContextMenu={openContextMenu}
        onClick={closeContextMenu}
        onKeyDown={(event) => {
          if (event.key === "Escape") closeContextMenu(event);
        }}
        onBlur={closeContextMenu}
      >
        <Table
          data={data?.responseList?.[0]?.data?.items ?? []}
          columns={effectiveColumns}
          renderLoading={() => <Loader />}
          maxHeight={"600px"}
          isLoading={isLoading || isPending}
          headerChildren={
            <OutageTableHeader
              selectedRows={selectedRows}
              setSelectedColumnKeys={setSelectedColumnKeys}
              selectedColumnKeys={selectedColumnKeys}
              columnOrder={columnOrder}
              setColumnOrder={setColumnOrder}
              outageData={data?.responseList?.[0]?.data?.items ?? []}
              onFilterClear={tableWholeFilterClear}
              title="Planlı Kesintiler"
              direction={"up"}
              outageColumns={allColumns}
              type={"approved"}
              appliedFilters={appliedFilters}
            />
          }
          selectRowsHandler={toggleSelectRow}
          hasCheckbox
          selectedRows={selectedRows}
          handleContextMenu={openContextMenu}
          idKey="plannedOutageId"
          totalPagesProp={data?.responseList?.[0]?.totalPages}
          pageChangeHanlder={handlePageChange}
          setCurrentPage={setPage}
          currentPage={page}
          appliedFilters={appliedFilters}
          onFilterChange={onFilterChange}
          onFilterSubmit={onFilterSubmit}
          onFilterClear={onFilterClear}
          removeFilterByKey={removeTempFilterByKey}
          totalCount={data?.responseList?.[0]?.data?.totalCount}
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
              background: "white",
              boxShadow: "0px 4px 6px rgba(0,0,0,0.1)",
              padding: "8px",
              zIndex: 1000,
              borderRadius: "12px",
              maxHeight: "420px",
              overflowY: "auto",
              minWidth: "330px",
            }}
            ref={contextMenuRef}
          >
            <ApprovedOutageOperationContent
              optionsHandler={optionsHandler}
              selectedRows={selectedRows}
              outageData={data?.responseList?.[0]?.data?.items ?? []}
            />
          </div>
        )}
      </div>
      <OutageOperationSections
        selectedRows={selectedRows}
        isModalOpen={isModalOpen}
        isDrawerOpen={isDrawerOpen}
        tableDrawer={tableDrawer}
        treeChartModal={treeChartModal}
        drawerValues={drawerValues}
        modalValues={modalValues}
        modalSize={modalSize}
        setTableDrawer={setTableDrawer}
        setIsDrawerOpen={setIsDrawerOpen}
        handleCloseModal={handleCloseModal}
        handleConfirm={handleConfirm}
        handleCancel={handleCancel}
        modalSizeHanlder={modalSizeHanlder}
        closeDrawer={closeDrawer}
        cancelationStep={cancelationStep}
        outageData={data?.responseList?.[0]?.data?.items ?? []}
      />
    </>
  );
};

export default PlannedOutageApprovedTable;
