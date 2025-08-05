import { Loader } from "@/components/ui/loader/loader";
import Table from "@/components/ui/Table/table";
import { notificationColumns as notificationColumnsConfig } from "@/helpers/data/notification";
import { useNotifcation } from "@/hooks/notifications";
import { useNotificationOperations } from "@/hooks/use-notification-action";
import { openDrawer } from "@/store/app/drawer-slice";
import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import "./notification.scss";
import NotificationTableHeader from "./table-header/notification-table-header";
import NotificationOperationsContent from "./table-header/operations/notification-operations-content";
import NotificationOperationsSections from "./table-header/operations/notification-operations-sections";
import { useTranslation } from "react-i18next";
import { useTableFilters } from "@/hooks/use-table-filters";
import { FilterItem, setTableFilters } from "@/store/app/filter-slice";
import { setOrder, setSelected } from "@/store/app/columns-slice";

const NotificationTable = () => {
  const contextMenuRef = useRef<HTMLDivElement | null>(null);
  const { t } = useTranslation();
  const tableName = "notification";

  const [selectedRows, setSelectedRows] = useState<number[]>([]);
  const [tempFilters, setTempFilters] = useState<FilterItem[]>([]);

  const [currentSort, setCurrentSort] = useState<{
    field: string;
    direction: "Asc" | "Desc";
  } | null>(null);

  const [contextMenu, setContextMenu] = useState<{
    x: number;
    y: number;
  } | null>(null);

  const dispatch = useDispatch();
  const {
    isDropdownOpen,
    isModalOpen,
    isDrawerOpen,
    isDetailsDrawerOpen,
    tableDrawer,
    forwardDrawer,
    drawerValues,
    cancelationStep,
    seperateInterruptionShow,
    toggleDropdown,
    handleCancel,
    handleCloseModal,
    handleConfirm,
    optionsHandler,
    setIsDrawerOpen,
    setIsDetailsDrawerOpen,
    setTableDrawer,
    setForwardDrawer,
    setSeperateInterruptionShow,
  } = useNotificationOperations();

  const {
    filters: appliedFilters,
    setFilter: onFilterChange,
    clearFilters: onFilterClear,
    removeFilterByKey,
    setRefetchCallback,
  } = useTableFilters(tableName);

  const handleRowClick = (rowData: any) => {
    dispatch(
      openDrawer({
        title: "TBC524",
        type: "notification",
        id: rowData?.notificationId,
        rowData: rowData,
      })
    );
  };

  const [page, setPage] = useState<number>(0);
  const [pageSize, setPageSize] = useState<number>(10);

  // const pageSize = 10;

  const { data, isLoading, refetch, isPending } = useNotifcation(
    page,
    pageSize,
    appliedFilters,
    currentSort
  );

  useEffect(() => {
    setRefetchCallback(refetch);
  }, [refetch]);

  useEffect(() => {
    const isEqual =
      JSON.stringify(tempFilters) === JSON.stringify(appliedFilters);
    if (!isEqual) {
      setTempFilters(appliedFilters);
    }
  }, []);

  const setFilter = (key: string, filterType: string, value: any) => {
    const isEmpty =
      value === "" ||
      value == null ||
      (Array.isArray(value) && value.length === 0) ||
      (typeof value === "object" &&
        !Array.isArray(value) &&
        !value.start?.trim() &&
        !value.end?.trim());

    setTempFilters((prev) => {
      if (isEmpty) {
        // Remove filter by key
        return prev.filter((f) => f.key !== key);
      } else {
        // Replace or add the filter
        const others = prev.filter((f) => f.key !== key);
        return [...others, { key, filterType, value }];
      }
    });
  };

  const handleSortChange = (field: string, direction: "Asc" | "Desc") => {
    setCurrentSort({ field, direction });
    setPage(0);
  };

  const notificationColumns = notificationColumnsConfig(
    handleRowClick,
    t,
    tempFilters,
    setFilter
  );
  const defaultSelected = notificationColumns.map((col) => col.accessorKey);
  const defultOrder = notificationColumns.map((col) => col.accessorKey);

  const {
    order: reduxOrder = defultOrder,
    selected: reduxSelected = defaultSelected,
  } = useSelector((state: any) => state.columns[tableName] ?? {});

  const [selectedColumnKeys, setSelectedColumnKeys] =
    useState<string[]>(reduxSelected);
  const [columnOrder, setColumnOrder] = useState<string[]>(reduxOrder);

  const effectiveColumns = columnOrder
    .filter((accessorKey) => selectedColumnKeys.includes(accessorKey))
    .map((accessorKey) =>
      notificationColumns.find((col) => col.accessorKey === accessorKey)
    )
    .filter(Boolean) as typeof notificationColumns;

  useEffect(() => {
    dispatch(setOrder({ table: tableName, order: columnOrder }));
  }, [columnOrder]);

  useEffect(() => {
    dispatch(setSelected({ table: tableName, selected: selectedColumnKeys }));
  }, [selectedColumnKeys]);

  const handleContextMenu = (
    event: React.MouseEvent<HTMLElement>,
    rowId?: number
  ) => {
    event.preventDefault();

    const menuWidth = 310;
    const menuHeight = 380;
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
    setSelectedRows(data?.data?.items.map((row: any) => row.notificationId));
  };

  const deselectAllRows = () => {
    setSelectedRows([]);
  };

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
    setSelectedRows([]);
    refetch(); // ✅ manual refetch on page change
  };

  const handlePerPageChange = (newPage: any) => {
    setPageSize(newPage);
  };

  const onFilterSubmit = () => {
    dispatch(setTableFilters({ table: tableName, filters: tempFilters }));
    setPage(0); // reset page
  };

  const removeTempFilterByKey = (key: any) => {
    const temperoryFilters = tempFilters?.filter((f) => f.key !== key);
    setTempFilters(temperoryFilters);
    removeFilterByKey(key);
  };

  const tableWholeFilterClear = () => {
    setTempFilters([]);
    onFilterClear();
  };

  return (
    <>
      <div
        onContextMenu={(event) => handleContextMenu(event)}
        onClick={handleClose}
        style={{ gridColumn: "span 12" }}
        className="notification-main-table"
        onKeyDown={(event) => {
          if (event.key === "Escape") setContextMenu(null);
        }}
        onBlur={handleClose}
      >
        <Table
          data={data?.data?.items ?? []}
          columns={effectiveColumns}
          isLoading={isLoading || isPending}
          renderLoading={() => <Loader />}
          maxHeight="600px"
          headerChildren={
            <NotificationTableHeader
              selectedRows={selectedRows}
              setSelectedColumnKeys={setSelectedColumnKeys}
              selectedColumnKeys={selectedColumnKeys}
              columnOrder={columnOrder}
              setColumnOrder={setColumnOrder}
              data={data?.data?.items ?? []}
              onFilterClear={tableWholeFilterClear}
            />
          }
          selectRowsHandler={selectRowsHandler}
          hasCheckbox
          selectedRows={selectedRows}
          handleContextMenu={handleContextMenu}
          idKey="notificationId"
          totalPagesProp={data?.totalPages}
          setCurrentPage={setPage}
          currentPage={page}
          pageChangeHanlder={handlePageChange}
          appliedFilters={appliedFilters}
          onFilterChange={onFilterChange}
          onFilterSubmit={onFilterSubmit}
          onFilterClear={onFilterClear}
          removeFilterByKey={removeTempFilterByKey}
          currentSort={currentSort}
          onSortChange={handleSortChange}
          totalCount={data?.data.totalCount}
          setPageSize={handlePerPageChange}
          pageSize={pageSize}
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
              minWidth: "330px",
            }}
            ref={contextMenuRef}
          >
            <NotificationOperationsContent
              optionsHandler={optionsHandler}
              selectedRows={selectedRows}
              toggleDropdown={toggleDropdown}
              isDropdownOpen={isDropdownOpen}
              data={data?.data?.items ?? []}
            />
          </div>
        )}
      </div>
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
        seperateInterruptionShow={seperateInterruptionShow}
        setSeperateInterruptionShow={setSeperateInterruptionShow}
        notifData={data?.data?.items ?? []}
      />
    </>
  );
};

export default NotificationTable;
