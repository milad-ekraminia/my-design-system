import { useState } from "react";
import { ChevronDownSvg } from "@/assets/icons/chevron-down-svg";
import { NoPowerSvg } from "@/assets/icons/no-power-svg";
import { EarthLocationSvg } from "@/assets/icons/earth-location-svg";
import { DocumentSvg } from "@/assets/icons/document-svg";
import { FolderCloseSvg } from "@/assets/icons/folder-close-svg";
import { MinusCalenderSvg } from "@/assets/icons/minus-calender-svg";
import { AddCalenderSvg } from "@/assets/icons/add-calender-svg";
import { ListSvg } from "@/assets/icons/list-svg";
import { Button } from "@/components/ui/button/button";
import { DropdownWrapper } from "@/components/ui/dropdown/dropdown-wrapper/drop-down-wrapper";
import { NotificationModal } from "@/components/ui/notification-modal/notification-modal";
import {
  outageOperationColumns,
  outageOperationData,
} from "@/helpers/data/outage";
import { DrawerForms } from "./drawer-forms";
import { DrawerTable } from "./drawer-table";
import { getClassNames } from "@/helpers/get-class-names";
import { NetworkSvg } from "@/assets/icons/network-svg";
import { FolderCheckMarkSvg } from "@/assets/icons/folder-check-mark-svg";
import Drawer from "@/components/ui/drawer/drawer";
import TreeChart from "@/components/ui/tree-chart/tree-chart";
interface OperationsProps {
  selectedRows?: number[];
}
export const OutageOperations = ({ selectedRows = [] }: OperationsProps) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [tableDrawer, setTableDrawer] = useState(false);
  const [treeChartModal, setTreeChartModal] = useState(false);
  const [modalSize, setModalSize] = useState<"lg" | "full" | "sm" | "md">("lg");
  const modalSizeHanlder = () => {
    setModalSize(modalSize === "lg" ? "full" : "lg");
  };
  const closeDrawer = () => {
    setTreeChartModal(false);
  };
  const IsMultiple = selectedRows.length > 1;
  const [modalValues, setModalValues] = useState({
    title: "",
    description: "",
  });
  const [drawerValues, setDrawerValues] = useState({
    title: "",
    type: "",
  });
  const handleCancel = () => {
    setIsModalOpen(false);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setModalValues({ title: "", description: "" });
  };

  const handleConfirm = () => {
    setIsModalOpen(false);
  };
  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };
  const optionsHandler = (option: string) => {
    switch (option) {
      case "Plansız":
        setIsDrawerOpen(!isDrawerOpen);
        setDrawerValues({
          title: "Plansız Kesinti Oluştur",
          type: "plansız",
        });
        break;
      case "Planlı":
        setIsDrawerOpen(!isDrawerOpen);
        setDrawerValues({
          title: "Planlı Kesinti Oluştur",
          type: "planlı",
        });
        break;
      case "notif":
        setIsModalOpen(!isModalOpen);
        setModalValues({
          title: "modal title",
          description: "modal desc",
        });
        break;
      case "table":
        setTableDrawer(!tableDrawer);
        setModalValues({
          title: "modal title",
          description: "modal desc",
        });
        break;
      case "tree":
        setTreeChartModal(!treeChartModal);
        setModalValues({
          title: "modal title",
          description: "modal desc",
        });
        break;
    }
  };
  const content = (
    <div className="menu-container">
      <button className="menu-item" onClick={toggleDropdown}>
        <div className={`menu-item-text ${isDropdownOpen ? "active" : ""}`}>
          <div className="menu-item-text-title">
            <NoPowerSvg />
            <span>Kesintiye Ata</span>
          </div>
          <span className={`icon ${isDropdownOpen ? "open" : ""}`}>
            <ChevronDownSvg />
          </span>
        </div>
        {isDropdownOpen && (
          <div className="dropdown">
            <button
              className="dropdown-item"
              onClick={() => {
                optionsHandler("Plansız");
              }}
            >
              <MinusCalenderSvg />
              <span>Plansız Kesinti Oluştur</span>
            </button>
            <button
              className="dropdown-item "
              onClick={() => {
                optionsHandler("Planlı");
              }}
            >
              <AddCalenderSvg stroke="#475467" />
              <span>Planlı Kesinti Oluştur</span>
            </button>
          </div>
        )}
      </button>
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
      <button
        className={getClassNames("menu-item", [[IsMultiple, "disabled"]])}
        disabled={IsMultiple}
        onClick={() => {
          optionsHandler("table");
        }}
      >
        <div className="menu-item-text">
          <div className="menu-item-text-title">
            <FolderCheckMarkSvg />
            <span>Kademe Oluştur</span>
          </div>
        </div>
      </button>
      <button
        className={getClassNames("menu-item", [[IsMultiple, "disabled"]])}
        disabled={IsMultiple}
        onClick={() => {
          optionsHandler("tree");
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
          optionsHandler("notif");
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
          optionsHandler("notif");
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
      >
        <p className="operation-notif-body">
          Seçtiğiniz 1234 numaralı bildirim 3456 numaralı kesinti ile
          eşleştirilecektir. Onaylıyor musunuz?
        </p>
      </NotificationModal>
      <DrawerForms
        drawerValues={drawerValues}
        onClose={() => {
          setIsDrawerOpen(false);
        }}
        isOpen={isDrawerOpen}
      />
      <DrawerTable
        title="Kesintiye Ata"
        onClose={() => {
          setTableDrawer(false);
        }}
        isOpen={tableDrawer}
        data={outageOperationData}
        columns={outageOperationColumns}
      />
      {/* <TreeChartModal isOpen={treeChartModal} setIsOpen={setTreeChartModal} /> */}
      <Drawer
        isOpen={treeChartModal}
        onClose={closeDrawer}
        hasFooter={false}
        isFull={modalSize == "full" ? true : false}
      >
        <TreeChart
          title="Tek Hat Gösterimi"
          modalSizeHanlder={modalSizeHanlder}
        />
      </Drawer>
    </>
  );
};
