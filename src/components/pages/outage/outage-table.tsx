import { Loader } from "@/components/ui/loader/loader";
import Table from "@/components/ui/Table/table";
import { outageColumns as outageColumnsConfig } from "@/helpers/data/outage-table-column";
import { useOutages } from "@/hooks/outage";
import { useOutageActions } from "@/hooks/use-outage-actions";
import { openDrawer } from "@/store/app/drawer-slice";
import { useEffect, useRef, useState } from "react";
import { useDispatch } from "react-redux";
import "./outage.scss";
import OutageOperationContent from "./table-header/operations/outage-operation-content";
import OutageOperationSections from "./table-header/operations/outage-operations-sections";
import OutageTableHeader from "./table-header/outage-table-header";
import { useTranslation } from "react-i18next";
import { TableFilter } from "@/types/table-filter";

const OutageTable = () => {
  const dispatch = useDispatch();
  const { t } = useTranslation();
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
    setDrawerValues,
    setIsDrawerOpen,
  } = useOutageActions();
  const contextMenuRef = useRef<HTMLDivElement | null>(null);
  const [selectedRows, setSelectedRows] = useState<number[]>([]);
  const [contextMenu, setContextMenu] = useState<{
    x: number;
    y: number;
  } | null>(null);
  const [page, setPage] = useState<number>(0);
  const pageSize = 10;

  const handleRowClick = (rowData: any) => {
    dispatch(
      openDrawer({
        title: "TBC524",
        type: "outage",
        id: rowData?.outageID,
        rowData,
      })
    );
  };
  const [appliedFilters, setAppliedFilters] = useState<TableFilter[]>([]);
  console.log("🚀 ~ OutageTable ~ appliedFilters:", appliedFilters)
  const handleFilterChange = (
    key: string,
    filterType: string,
    value: string | number | { start?: string; end?: string }
  ) => {
    console.log("🚀 ~  FiltersItem:", key,filterType,value);
    setAppliedFilters((prev) => {
      const withoutCurrent = prev.filter((f) => f.key !== key);

      // handle empty date ranges or empty values
      if (
        value === "" ||
        value == null ||
        (typeof value === "object" &&
          !value.start?.trim() &&
          !value.end?.trim())
      ) {
        return withoutCurrent;
      }

      return [...withoutCurrent, { key, filterType, value }];
    });
  };
  const outageColumns = outageColumnsConfig(
    handleRowClick,
    t,
    appliedFilters,
    handleFilterChange
  );
  const { data, isLoading } = useOutages(page, pageSize);
  const [columnOrder, setColumnOrder] = useState<any>(
    outageColumns?.map((col) => col.accessorKey)
  );

  const [selectedColumnKeys, setSelectedColumnKeys] = useState<any>(
    outageColumns?.map((col) => col?.accessorKey)
  );

  // This holds the **working** filters inside the filter UI before submit
  const [workingFilters, setWorkingFilters] = useState<{
    [key: string]: TableFilter;
  }>({});

  // Called on filter input change, updates workingFilters
  const onFilterChange = (
    key: string,
    filterType: string,
    value: string | number
  ) => {
    setWorkingFilters((prev) => ({
      ...prev,
      [key]: { key, filterType, value },
    }));
  };

  // Called when user presses Submit in the filter dropdown
  const onFilterSubmit = () => {
    setAppliedFilters(Object.values(workingFilters));
    // now you can send `appliedFilters` to your backend
    console.log("Submit filters:", Object.values(workingFilters));
  };
  const onFilterClear = () => {
    setWorkingFilters({});
    setAppliedFilters([]);
  };

  const effectiveColumns = columnOrder
    .filter((accessorKey: any) => selectedColumnKeys.includes(accessorKey))
    .map((accessorKey: any) =>
      outageColumns?.find((col) => col.accessorKey === accessorKey)
    )
    .filter(Boolean) as typeof outageColumns;

  const handleContextMenu = (
    event: React.MouseEvent<HTMLElement>,
    rowId?: number
  ) => {
    event.preventDefault();

    const menuWidth = 310;
    const menuHeight = 600;
    let x = event.clientX;
    let y = event.clientY;

    if (x + menuWidth > window.innerWidth) {
      x = window.innerWidth - menuWidth - 10;
    }
    if (y + menuHeight > window.innerHeight) {
      y = window.innerHeight - menuHeight - 10;
    }

    if (selectedRows?.length === 0 && rowId !== undefined) {
      setSelectedRows([rowId]);
    }

    setContextMenu({ x, y });
  };

  const selectRowsHandler = (id: number, isAll = false) => {
    if (isAll) {
      if (selectedRows?.length === data?.data?.items.length) {
        deselectAllRows();
      } else {
        selectAllRows();
      }
    } else {
      if (selectedRows?.includes(id)) {
        setSelectedRows(selectedRows?.filter((rowId) => rowId !== id));
      } else {
        setSelectedRows([...selectedRows, id]);
      }
    }
  };

  const selectAllRows = () => {
    setSelectedRows(data?.data?.items?.map((row: any) => row.outageID));
  };

  const deselectAllRows = () => {
    setSelectedRows([]);
  };

  const handleClose = (
    event: React.MouseEvent<HTMLElement> | React.FocusEvent<HTMLElement>
  ) => {
    if (
      event.type === "click" ||
      (event.type === "focusout" &&
        contextMenuRef.current &&
        !contextMenuRef.current.contains(event.target as Node))
    ) {
      setContextMenu(null);
    }
  };

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
  };
  useEffect(() => {
    setSelectedRows([]);
  }, [page]);
  return (
    <>
      <div
        style={{ gridColumn: "span 12" }}
        className="outage-main-table"
        onContextMenu={(event) => handleContextMenu(event)}
        onClick={handleClose}
        onKeyDown={(event) => {
          if (event.key === "Escape") setContextMenu(null);
        }}
        onBlur={handleClose}
      >
        <Table
          data={data?.data?.items ?? []}
          columns={effectiveColumns}
          renderLoading={() => <Loader />}
          maxHeight="420px"
          isLoading={isLoading}
          headerChildren={
            <OutageTableHeader
              selectedRows={selectedRows}
              setSelectedColumnKeys={setSelectedColumnKeys}
              selectedColumnKeys={selectedColumnKeys}
              columnOrder={columnOrder}
              setColumnOrder={setColumnOrder}
              outageData={data?.data?.items ?? []}
            />
          }
          selectRowsHandler={selectRowsHandler}
          hasCheckbox
          selectedRows={selectedRows}
          handleContextMenu={handleContextMenu}
          idKey="outageID"
          totalPagesProp={data?.totalPages}
          pageChangeHanlder={handlePageChange}
          setCurrentPage={setPage}
          currentPage={page}
          appliedFilters={appliedFilters}
          onFilterChange={onFilterChange}
          onFilterSubmit={onFilterSubmit}
          onFilterClear={onFilterClear}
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
              overflowY: "scroll",
            }}
            ref={contextMenuRef}
          >
            <OutageOperationContent
              optionsHandler={optionsHandler}
              selectedRows={selectedRows}
              setTableDrawer={setTableDrawer}
              tableDrawer={tableDrawer}
              setDrawerValues={setDrawerValues}
              setIsDrawerOpen={setIsDrawerOpen}
              isDrawerOpen={isDrawerOpen}
              outageData={data?.data?.items ?? []}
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
        outageData={data?.data?.items ?? []}
      />
    </>
  );
};

export default OutageTable;
