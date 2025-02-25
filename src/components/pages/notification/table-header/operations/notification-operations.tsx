import { useState } from "react";
import { ListSvg } from "@/assets/icons/list-svg";
import { Button } from "@/components/ui/button/button";
import { DropdownWrapper } from "@/components/ui/dropdown/dropdown-wrapper/drop-down-wrapper";

import NotificationOperationsContent from "./notification-operations-content";
import NotificationOperationsSections from "./notification-operations-sections";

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
        <NotificationOperationsContent
          optionsHandler={optionsHandler}
          selectedRows={selectedRows}
          toggleDropdown={toggleDropdown}
          isDropdownOpen={isDropdownOpen}
        />
      </DropdownWrapper>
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
