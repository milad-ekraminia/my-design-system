import { useState } from "react";
import { EarthLocationSvg } from "@/assets/icons/earth-location-svg";
import { DocumentSvg } from "@/assets/icons/document-svg";
import { FolderCloseSvg } from "@/assets/icons/folder-close-svg";
import { ListSvg } from "@/assets/icons/list-svg";
import { Button } from "@/components/ui/button/button";
import { DropdownWrapper } from "@/components/ui/dropdown/dropdown-wrapper/drop-down-wrapper";
import { getClassNames } from "@/helpers/get-class-names";
import AssignToInterruption from "./assign-to-interruption";
import CreateLevel from "./create-level";
import { DrawerTable } from "./drawer-table";
import {
  outageOperationColumns,
  outageOperationData,
} from "@/helpers/data/outage";
import { DrawerForms } from "./drawer-forms";
import CancelNotification from "./cancel-notification";
import Drawer from "@/components/ui/drawer/drawer";
import DetailsDrawer from "./details-drawer";
import { NetworkSvg } from "@/assets/icons/network-svg";
import TreeChart from "@/components/ui/tree-chart/tree-chart";
import { NotificationModal } from "@/components/ui/notification/notification-modal/notification-modal";
interface OperationsProps {
  selectedRows?: number[];
}
export const OutageOperations = ({ selectedRows = [] }: OperationsProps) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [tableDrawer, setTableDrawer] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const [drawerValues, setDrawerValues] = useState({
    title: "",
    type: "",
    formType: "",
  });
  const [modalValues, setModalValues] = useState({
    title: "",
    description: "",
    type: "",
  });
  const [treeChartModal, setTreeChartModal] = useState(false);
  const [modalSize, setModalSize] = useState<"lg" | "full">("lg");

  const closeDrawer = () => {
    setTreeChartModal(false);
  };
  const modalSizeHanlder = () => {
    setModalSize(modalSize == "lg" ? "full" : "lg");
  };

  const IsMultiple = selectedRows.length > 1;
  const handleCancel = () => {
    setIsModalOpen(false);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setModalValues({ title: "", description: "", type: "" });
  };

  const handleConfirm = () => {
    setIsModalOpen(false);
  };

  const optionsHandler = (option: string) => {
    switch (option) {
      case "cancel-notif":
        setIsModalOpen(!isModalOpen);
        setModalValues({
          title: "UYARI",
          description: "",
          type: "cancel-notif",
        });
        break;
      case "archive-notif":
        setIsModalOpen(!isModalOpen);
        setModalValues({
          title: "UYARI",
          description: "",
          type: "archive-notif",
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
    }
  };
  const content = (
    <div className="menu-container">
      <AssignToInterruption
        setDrawerValues={setDrawerValues}
        setIsDrawerOpen={setIsDrawerOpen}
        isDrawerOpen={isDrawerOpen}
      />
      <button
        className={getClassNames("menu-item", [[IsMultiple, "disabled"]])}
        disabled={IsMultiple}
        onClick={() => {
          optionsHandler("tree");
        }}
      >
        <div className="menu-item-text">
          <div className="menu-item-text-title">
            <NetworkSvg stroke="#475467" />
            <span>Kesintiyi Ağaçta Göster</span>
          </div>
        </div>
      </button>
      {/* <OutageTree selectedRows={selectedRows} /> */}
      <CreateLevel
        selectedRows={selectedRows}
        setTableDrawer={setTableDrawer}
        tableDrawer={tableDrawer}
      />
      <button
        className={getClassNames("menu-item", [[IsMultiple, "disabled"]])}
        disabled={IsMultiple}
        onClick={() => {
          optionsHandler("data");
        }}
      >
        <div className="menu-item-text">
          <div className="menu-item-text-title">
            <DocumentSvg />

            <span>Kesintinin Detayına Git</span>
          </div>
        </div>
      </button>
      <button className="menu-item">
        <div className="menu-item-text">
          <div className="menu-item-text-title">
            <EarthLocationSvg />
            <span>Kesintiyi Haritada Göster</span>
          </div>
        </div>
      </button>
      <button
        className="menu-item"
        onClick={() => {
          optionsHandler("cancel-notif");
        }}
      >
        <div className="menu-item-text">
          {" "}
          <div className="menu-item-text-title">
            <FolderCloseSvg />
            <span> Kesintiyi İptal Et</span>
          </div>
        </div>
      </button>
      <button
        className="menu-item"
        onClick={() => {
          optionsHandler("archive-notif");
        }}
      >
        <div className="menu-item-text">
          {" "}
          <div className="menu-item-text-title">
            <FolderCloseSvg />
            <span> Kesintiyi Arşivle</span>
          </div>
        </div>
      </button>
    </div>
  );
  return (
    <>
      <DropdownWrapper
        title={
          <div className="operation-title">
            <span className="">Operasyonlar</span>
            <div className="operation-title-amount">
              {selectedRows.length} Kesinti
            </div>
          </div>
        }
        toggleBtn={
          <Button onClick={() => {}} variant="secondary" leftIcon={<ListSvg />}>
            <span className="">Operasyonlar</span>
          </Button>
        }
        closeButton={true}
        leftOffset="-100px"
      >
        {content}
      </DropdownWrapper>
      <NotificationModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        title={modalValues.title}
        description={modalValues.description}
        onConfirm={handleConfirm}
        onCancel={handleCancel}
        submitButtonText="Devam Et"
        cancelButtonText="Vazgeç"
        footerType="confirmationNotif"
        modalSize="md"
      >
        {modalValues?.type == "cancel-notif" ? (
          <CancelNotification itemAmount={selectedRows.length} />
        ) : (
          <p className="operation-notif-body">
            XX numaralı Kesinti arşivlenecektir. Onaylıyor musunuz?
          </p>
        )}
      </NotificationModal>

      <DrawerTable
        title="Kesintiye Ata"
        onClose={() => {
          setTableDrawer(false);
        }}
        isOpen={tableDrawer}
        data={outageOperationData}
        columns={outageOperationColumns}
      />
      <Drawer
        isOpen={isDrawerOpen}
        onClose={() => {
          setIsDrawerOpen(false);
        }}
        title={drawerValues?.title}
        hasFooter={drawerValues?.type !== "data"}
        size={drawerValues?.type == "data" ? "lg" : "md"}
      >
        {drawerValues?.type == "data" ? (
          <DetailsDrawer />
        ) : (
          <DrawerForms drawerValues={drawerValues} />
        )}
      </Drawer>
      <Drawer
        isOpen={treeChartModal}
        onClose={closeDrawer}
        hasFooter={false}
        size={modalSize}
      >
        <TreeChart
          title="Tek Hat Gösterimi"
          modalSizeHanlder={modalSizeHanlder}
          showZoom={false}
        />
      </Drawer>
    </>
  );
};
