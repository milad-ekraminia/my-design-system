import Table from "@/components/ui/Table/table";
import OutageTableHeader from "./table-header/outage-table-header";
import { useRef, useState } from "react";
import "./outage.scss";
import { outageColumns as outageColumnsConfig } from "@/helpers/data/outage";
import OutageOperationContent from "./table-header/operations/outage-operation-content";
import OutageOperationSections from "./table-header/operations/outage-operations-sections";
import { useDispatch } from "react-redux";
import { openDrawer } from "@/store/app/drawer-slice";
import { useOutageActions } from "@/hooks/use-outage-actions";
import { useOutages } from "@/hooks/outage";
import { Loader } from "@/components/ui/loader/loader";

const OutageTable = () => {
  const dispatch = useDispatch();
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

  // whenever `page` changes, this refires the query
  // const { data, isLoading } = useOutages(page, pageSize);
  const handleRowClick = (rowData: number) => {
    dispatch(openDrawer({ title: "TBC524", type: "outage" }));
  };
  const outageColumns = outageColumnsConfig(handleRowClick);
  const { data, isLoading } = useOutages(page, pageSize);
  const [columnOrder, setColumnOrder] = useState<string[]>(
    outageColumns.map((col) => col.accessorKey)
  );

  const [selectedColumnKeys, setSelectedColumnKeys] = useState<string[]>(
    outageColumns.map((col) => col?.accessorKey)
  );

  const effectiveColumns = columnOrder
    .filter((accessorKey) => selectedColumnKeys.includes(accessorKey))
    .map((accessorKey) =>
      outageColumns.find((col) => col.accessorKey === accessorKey)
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

    if (selectedRows.length === 0 && rowId !== undefined) {
      setSelectedRows([rowId]);
    }

    setContextMenu({ x, y });
  };

  const selectRowsHandler = (id: number, isAll = false) => {
    if (isAll) {
      if (selectedRows.length === data?.items.length) {
        deselectAllRows();
      } else {
        selectAllRows();
      }
    } else {
      if (selectedRows.includes(id)) {
        setSelectedRows(selectedRows.filter((rowId) => rowId !== id));
      } else {
        setSelectedRows([...selectedRows, id]);
      }
    }
  };

  const selectAllRows = () => {
    setSelectedRows(data?.items.map((row) => row.outageID));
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
          data={data?.items ?? []}
          columns={effectiveColumns}
          renderLoading={() => <Loader />}
          maxHeight="400px"
          isLoading={isLoading}
          headerChildren={
            <OutageTableHeader
              selectedRows={selectedRows}
              setSelectedColumnKeys={setSelectedColumnKeys}
              selectedColumnKeys={selectedColumnKeys}
              columnOrder={columnOrder}
              setColumnOrder={setColumnOrder}
            />
          }
          selectRowsHandler={selectRowsHandler}
          hasCheckbox
          selectedRows={selectedRows}
          handleContextMenu={handleContextMenu}
          idKey="outageID"
          totalPagesProp={data?.totalCount / pageSize}
          pageChangeHanlder={handlePageChange}
          setCurrentPage={setPage}
          currentPage={page}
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
      />
    </>
  );
};

export default OutageTable;
