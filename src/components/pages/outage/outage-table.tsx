import Table from "@/components/ui/Table/table";
import OutageTableHeader from "./table-header/outage-table-header";
import { useRef, useState } from "react";
import "./outage.scss";
import {
  outageColumns as outageColumnsConfig,
  outageData,
} from "@/helpers/data/outage";
import OutageOperationContent from "./table-header/operations/outage-operation-content";
import OutageOperationSections from "./table-header/operations/outage-operations-sections";
import { useDispatch } from "react-redux";
import { openDrawer } from "@/store/app/drawer-slice";
import { useToast } from "@/providers/toast-provider";

const OutageTable = () => {
  const dispatch = useDispatch();
  const { showToast } = useToast();
  const contextMenuRef = useRef<HTMLDivElement | null>(null);
  const [selectedRows, setSelectedRows] = useState<number[]>([]);
  const [contextMenu, setContextMenu] = useState<{
    x: number;
    y: number;
  } | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [tableDrawer, setTableDrawer] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const [drawerValues, setDrawerValues] = useState({
    title: "",
    type: "",
    formType: "",
  });
  const [modalValues, setModalValues] = useState<{
    title: string;
    description: string;
    type: string;
    text: JSX.Element | null;
  }>({
    title: "",
    description: "",
    type: "",
    text: null,
  });
  const handleRowClick = (rowData: number) => {
    console.log("rowData", rowData);
    dispatch(openDrawer({ title: "TBC524", type: "outage" }));
  };
  const outageColumns = outageColumnsConfig(handleRowClick);
  const [columnOrder, setColumnOrder] = useState<string[]>(
    outageColumns.map((col) => col.accessorKey)
  );
  const [treeChartModal, setTreeChartModal] = useState(false);
  const [modalSize, setModalSize] = useState<"lg" | "full">("lg");
  const [cancelationStep, setCancelationStep] = useState(0);
  const [selectedColumnKeys, setSelectedColumnKeys] = useState<string[]>(
    outageColumns.map((col) => col.accessorKey)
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
      if (selectedRows.length === outageData.length) {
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
    setSelectedRows(outageData.map((row) => row.id));
  };

  const deselectAllRows = () => {
    setSelectedRows([]);
  };

  const closeDrawer = () => {
    setTreeChartModal(false);
    // showToast("Operation successful!", "error");
  };

  const modalSizeHandler = () => {
    setModalSize(modalSize === "lg" ? "full" : "lg");
  };

  const handleCancel = () => {
    setCancelationStep(0);
    setIsModalOpen(false);
  };

  const handleCloseModal = () => {
    setCancelationStep(0);
    setIsModalOpen(false);
    setModalValues({ title: "", description: "", type: "", text: null });
    // showToast("Hata! İşlem başarız.", "error");
  };

  const handleConfirm = () => {
    if (cancelationStep == 0 && modalValues.type === "cancel-notif") {
      setCancelationStep(1);
    } else {
      setCancelationStep(0);
      showToast("İşleminiz başarılı kaydedildi.", "success");
      setIsModalOpen(false);
    }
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

  const optionsHandler = (option: string) => {
    switch (option) {
      case "cancel-notif":
        setIsModalOpen(!isModalOpen);
        setModalValues({
          title: "Kesinti İptali",
          description:
            selectedRows?.length > 1
              ? "Seçili kesinti veya kesintiler iptal edilecektir. Bu kesintilere bağlı bildirimler açığa çıkacaktır.Onaylıyor musunuz?"
              : "",
          type: "cancel-notif",
          text: (
            <>
              <button
                className="operation-notif-body__item-id"
                onClick={(e) => {
                  e.stopPropagation();

                  dispatch(openDrawer({ title: "TBC524", type: "outage" }));
                  handleCloseModal();
                }}
              >
                84832
              </button>{" "}
              numaralı kesinti iptal edilecektir. Onaylıyor musunuz?
            </>
          ),
        });
        break;
      case "archive-notif":
        setIsModalOpen(!isModalOpen);
        setModalValues({
          title: "Kesintiyi Arşivle",
          description:
            selectedRows?.length > 1
              ? "Seçtiğiniz kesintiler arşivlenecektir. Onaylıyor musunuz?"
              : "",
          type: "archive-notif",
          text: (
            <>
              Seçtiğiniz
              <button
                className="operation-notif-body__item-id"
                onClick={(e) => {
                  e.stopPropagation();

                  dispatch(openDrawer({ title: "TBC524", type: "outage" }));
                  handleCloseModal();
                }}
              >
                12345
              </button>
              numaralı kesinti arşivlenecektir.Onaylıyor musunuz?
            </>
          ),
        });
        break;
      case "tree":
        setTreeChartModal(!treeChartModal);
        break;
      case "data":
        setIsDrawerOpen(!isDrawerOpen);
        setDrawerValues({
          title: "TBC524",
          type: "data",
          formType: "",
        });
        break;
      case "energy":
        setIsDrawerOpen(!isDrawerOpen);
        setDrawerValues({
          title: "Kesintiye Enerji Ver",
          type: "energy",
          formType: "",
        });
        break;
      case "redirect-outage":
        setIsDrawerOpen(!isDrawerOpen);
        setDrawerValues({
          title: "Kesintiyi Farklı Birime Yönlendir",
          type: "redirect-outage",
          formType: "",
        });
        break;
      case "planned-outage":
        setIsModalOpen(!isModalOpen);
        setModalValues({
          title: "Planlı Kesintiyi Onayla",
          description:
            selectedRows?.length > 1
              ? "Seçtiğiniz planlı kesintiler onaylanacaktır. Onaylıyor musunuz?"
              : "",
          type: "planned-outage",
          text: (
            <>
              Seçtiğiniz
              <button
                className="operation-notif-body__item-id"
                onClick={(e) => {
                  e.stopPropagation();

                  dispatch(openDrawer({ title: "TBC524", type: "outage" }));
                  handleCloseModal();
                }}
              >
                12345
              </button>{" "}
              numaralı planlı kesinti onaylanacaktır.Onaylıyor musunuz?
            </>
          ),
        });
        break;
      case "sms":
        setIsModalOpen(!isModalOpen);
        setModalValues({
          title: "Manuel SMS Gönder",
          description: "",
          type: "sms",
          text: (
            <>
              Seçtiğiniz
              <button
                className="operation-notif-body__item-id"
                onClick={(e) => {
                  e.stopPropagation();

                  dispatch(openDrawer({ title: "TBC524", type: "outage" }));
                  handleCloseModal();
                }}
              >
                12345
              </button>{" "}
              numaralı kesinti için manuel SMS gönderilecektir.Onaylıyor
              musunuz?
            </>
          ),
        });
        break;
    }
    setContextMenu(null);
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
          data={outageData}
          columns={effectiveColumns}
          isLoading={false}
          renderLoading={() => <div>Loading...</div>}
          maxHeight="400px"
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
        modalSizeHanlder={modalSizeHandler}
        closeDrawer={closeDrawer}
        cancelationStep={cancelationStep}
      />
    </>
  );
};

export default OutageTable;
