import { useState } from "react";
import { ChevronDownSvg } from "@/assets/icons/chevron-down-svg";
import { NoPowerSvg } from "@/assets/icons/no-power-svg";
import { EarthLocationSvg } from "@/assets/icons/earth-location-svg";
import { DocumentSvg } from "@/assets/icons/document-svg";
import { FolderCloseSvg } from "@/assets/icons/folder-close-svg";
import { MinusCalenderSvg } from "@/assets/icons/minus-calender-svg";
import { ListSvg } from "@/assets/icons/list-svg";
import { Button } from "@/components/ui/button/button";
import { DropdownWrapper } from "@/components/ui/dropdown/dropdown-wrapper/drop-down-wrapper";
import { DrawerForms } from "./drawer-forms";
import { DrawerTable } from "./drawer-table";
import { CursurSwipeRightSvg } from "@/assets/icons/cursur-swipe-right-svg";
import { getClassNames } from "@/helpers/get-class-names";
import {
  outageOperationColumns,
  outageOperationData,
} from "@/helpers/data/outage";
import { NotificationModal } from "@/components/ui/notification/notification-modal/notification-modal";
import DetailsDrawer from "./details-drawer";
import NotificationCancelation from "./notification-cancelation";
import { ArrowUpRight } from "@/assets/icons/arrow-up-right-svg";
import ForwardNotification from "./forward-notification-drawer";
import { CursurSwipeLeftSvg } from "@/assets/icons/cursur-swipe-left-svg";

interface OperationsProps {
  selectedRows?: number[];
}
export const NotificationOperations = ({
  selectedRows = [],
}: OperationsProps) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isDetailsDrawerOpen, setIsDetailsDrawerOpen] = useState(false);
  const [tableDrawer, setTableDrawer] = useState(false);
  const [forwardDrawer, setForwardDrawer] = useState(false);

  const [drawerValues, setDrawerValues] = useState({
    title: "",
    type: "",
  });
  const [cancelationStep, setCancelationStep] = useState(0);
  const IsMultiple = selectedRows.length > 1;
  const handleCancel = () => {
    setCancelationStep(0);

    setIsModalOpen(false);
  };

  const handleCloseModal = () => {
    setCancelationStep(0);
    setIsModalOpen(false);
  };

  const handleConfirm = () => {
    if (cancelationStep == 0) {
      setCancelationStep(1);
    } else {
      setCancelationStep(0);
      setIsModalOpen(false);
    }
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

        break;
      case "ayir":
        setTableDrawer(!tableDrawer);
        setDrawerValues({
          title: "Kesintiden Ayır",
          type: "ayir",
        });
        break;
      case "ata":
        setTableDrawer(!tableDrawer);
        setDrawerValues({
          title: "Kesintiye Ata",
          type: "ata",
        });
        break;
      case "data":
        setIsDetailsDrawerOpen(!isDetailsDrawerOpen);
        setDrawerValues({
          title: "TCA423",
          type: "data",
        });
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
  const content = (
    <div className="menu-container">
      <button className="menu-item" onClick={toggleDropdown}>
        <div className={`menu-item-text ${isDropdownOpen ? "active" : ""}`}>
          <div className="menu-item-text-title">
            <NoPowerSvg />
            <span>Kesinti Oluştur</span>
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
          </div>
        )}
      </button>
      <button
        className={getClassNames("menu-item", [
          [selectedRows?.length == 0, "disabled"],
        ])}
        disabled={selectedRows?.length == 0}
        onClick={() => {
          optionsHandler("ata");
        }}
      >
        <div className="menu-item-text">
          <div className="menu-item-text-title">
            <CursurSwipeRightSvg />
            <span>Kesintiye Ata</span>
          </div>
        </div>
      </button>
      <button
        className={getClassNames("menu-item", [
          [selectedRows?.length == 0, "disabled"],
        ])}
        disabled={selectedRows?.length == 0}
        onClick={() => {
          optionsHandler("ayir");
        }}
      >
        <div className="menu-item-text">
          <div className="menu-item-text-title">
            <CursurSwipeLeftSvg />
            <span>Kesintiden Ayır</span>
          </div>
        </div>
      </button>
      <button
        className={getClassNames("menu-item", [
          [selectedRows?.length == 0, "disabled"],
        ])}
        disabled={selectedRows?.length == 0}
        onClick={() => {
          optionsHandler("map");
        }}
      >
        <div className="menu-item__tooltip">
          <span>İlgili aksiyon sadece tek bir kesinti için yapılabilir. </span>
        </div>
        <div className="menu-item-text">
          <div className="menu-item-text-title">
            <EarthLocationSvg />
            <span>Bildirimi Haritada Göster</span>
          </div>
        </div>
      </button>
      <button
        className={getClassNames("menu-item", [
          [selectedRows?.length != 1, "disabled"],
        ])}
        disabled={selectedRows?.length != 1}
        onClick={() => {
          optionsHandler("data");
        }}
      >
        {" "}
        <div className="menu-item__tooltip">
          <span>İlgili aksiyon sadece tek bir kesinti için yapılabilir. </span>
        </div>
        <div className="menu-item-text">
          <div className="menu-item-text-title">
            <DocumentSvg />
            <span>Bildirimi Detayına Git</span>
          </div>
        </div>
      </button>
      <button
        className={getClassNames("menu-item", [
          [selectedRows?.length == 0, "disabled"],
        ])}
        disabled={selectedRows?.length == 0}
        onClick={() => {
          optionsHandler("notif");
        }}
      >
        <div className="menu-item-text">
          <div className="menu-item-text-title">
            <FolderCloseSvg />
            <span> Bildirimi İptal Et</span>
          </div>
        </div>
      </button>
      <button
        className={getClassNames("menu-item", [
          [selectedRows?.length != 1, "disabled"],
        ])}
        disabled={IsMultiple}
        onClick={() => {
          optionsHandler("forward");
        }}
      >
        {" "}
        <div className="menu-item__tooltip">
          <span>İlgili aksiyon sadece tek bir kesinti için yapılabilir. </span>
        </div>
        <div className="menu-item-text">
          <div className="menu-item-text-title">
            <ArrowUpRight />
            <span> Bildirimi Farklı Birime Yönlendir</span>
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
              {selectedRows.length > 0 ? selectedRows.length : ""} Bildirim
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
        title={"Bildirimi İptal Et"}
        onConfirm={handleConfirm}
        onCancel={handleCancel}
        submitButtonText="Onayla"
        cancelButtonText="Vazgeç"
        footerType="confirmationNotif"
      >
        <NotificationCancelation
          selectedRows={selectedRows}
          cancelationStep={cancelationStep}
        />
      </NotificationModal>
      <DrawerForms
        drawerValues={drawerValues}
        onClose={() => {
          setIsDrawerOpen(false);
        }}
        isOpen={isDrawerOpen}
      />
      <DrawerTable
        onClose={() => {
          setTableDrawer(false);
        }}
        isOpen={tableDrawer}
        data={outageOperationData}
        columns={outageOperationColumns}
        drawerValues={drawerValues}
      />
      <DetailsDrawer
        isOpen={isDetailsDrawerOpen}
        onClose={() => {
          setIsDetailsDrawerOpen(false);
        }}
        drawerValues={drawerValues}
      />
      <ForwardNotification
        isOpen={forwardDrawer}
        onClose={() => {
          setForwardDrawer(false);
        }}
        drawerValues={drawerValues}
      />
    </>
  );
};
