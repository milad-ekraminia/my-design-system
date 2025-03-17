import Table from "@/components/ui/Table/table";
import NotificationTableHeader from "./table-header/notification-table-header";
import { useRef, useState } from "react";
import "./notification.scss";
import {
  notificationColumns as notificationColumnsConfig,
  notificationData,
} from "@/helpers/data/notification";
import NotificationOperationsContent from "./table-header/operations/notification-operations-content";
import NotificationOperationsSections from "./table-header/operations/notification-operations-sections";
import { openDrawer } from "@/store/app/drawer-slice";
import { useDispatch } from "react-redux";

const NotificationTable = () => {
  const contextMenuRef = useRef<HTMLDivElement | null>(null);

  const [selectedRows, setSelectedRows] = useState<number[]>([]);
  const [contextMenu, setContextMenu] = useState<{
    x: number;
    y: number;
  } | null>(null);
  const [isDropdownOpen, setIsDropdownOpen] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isDetailsDrawerOpen, setIsDetailsDrawerOpen] = useState(false);
  const [tableDrawer, setTableDrawer] = useState(false);
  const [forwardDrawer, setForwardDrawer] = useState(false);
  const [drawerValues, setDrawerValues] = useState({ title: "", type: "" });
  const [cancelationStep, setCancelationStep] = useState(0);
    const dispatch = useDispatch();

  const handleRowClick = (rowData: number) => {
    console.log("rowData", rowData);
    dispatch(openDrawer({ title: "TBC524", type: "notification" }));
  };
  const notificationColumns = notificationColumnsConfig(handleRowClick);
  // State to track which columns are selected.
  const [selectedColumnKeys, setSelectedColumnKeys] = useState<string[]>(
    notificationColumns.map((col) => col.accessorKey)
  );
  // State to track the desired order of columns.
  const [columnOrder, setColumnOrder] = useState<string[]>(
    notificationColumns.map((col) => col.accessorKey)
  );

  // Merge the two states: filter the column order by selected keys,
  // then map back to the original column definitions.
  const effectiveColumns = columnOrder
    .filter((accessorKey) => selectedColumnKeys.includes(accessorKey))
    .map((accessorKey) =>
      notificationColumns.find((col) => col.accessorKey === accessorKey)
    )
    .filter(Boolean) as typeof notificationColumns;

  const handleCancel = () => {
    setCancelationStep(0);
    setIsModalOpen(false);
  };

  const handleCloseModal = () => {
    setCancelationStep(0);
    setIsModalOpen(false);
  };

  const handleConfirm = () => {
    if (cancelationStep === 0) {
      setCancelationStep(1);
    } else {
      setCancelationStep(0);
      setIsModalOpen(false);
    }
  };

  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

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

    if (selectedRows.length === 0 && rowId !== undefined) {
      setSelectedRows([rowId]);
    }

    setContextMenu({ x, y });
  };

  // Handle both click and focusout events.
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
      if (selectedRows.length === notificationData.length) {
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
    setSelectedRows(notificationData.map((row) => row.id));
  };

  const deselectAllRows = () => {
    setSelectedRows([]);
  };

  const optionsHandler = (option: string) => {
    switch (option) {
      case "Plansız":
        setIsDrawerOpen(!isDrawerOpen);
        setDrawerValues({ title: "Plansız Kesinti Oluştur", type: "plansız" });
        break;
      case "Planlı":
        setIsDrawerOpen(!isDrawerOpen);
        setDrawerValues({ title: "Planlı Kesinti Oluştur", type: "planlı" });
        break;
      case "notif":
        setIsModalOpen(!isModalOpen);
        break;
      case "ayir":
        setTableDrawer(!tableDrawer);
        setDrawerValues({ title: "Kesintiden Ayır", type: "ayir" });
        break;
      case "ata":
        setTableDrawer(!tableDrawer);
        setDrawerValues({ title: "Kesintiye Ata", type: "ata" });
        break;
      case "data":
        setIsDetailsDrawerOpen(!isDetailsDrawerOpen);
        setDrawerValues({ title: "TCA423", type: "data" });
        break;
      case "forward":
        setForwardDrawer(!forwardDrawer);
        setDrawerValues({
          title: "Bildirimi Farklı Birime Yönlendir",
          type: "forward",
        });
        break;
    }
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
          data={notificationData}
          columns={effectiveColumns}
          isLoading={false}
          renderLoading={() => <div>Loading...</div>}
          maxHeight="400px"
          headerChildren={
            <NotificationTableHeader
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
            <NotificationOperationsContent
              optionsHandler={optionsHandler}
              selectedRows={selectedRows}
              toggleDropdown={toggleDropdown}
              isDropdownOpen={isDropdownOpen}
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
      />
    </>
  );
};

export default NotificationTable;
