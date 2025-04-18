// useNotificationOperations.ts
import { useState } from "react";

interface DrawerValues {
  title: string;
  type: string;
}

interface UseNotificationOperationsReturn {
  isDropdownOpen: boolean;
  isModalOpen: boolean;
  isDrawerOpen: boolean;
  isDetailsDrawerOpen: boolean;
  tableDrawer: boolean;
  forwardDrawer: boolean;
  drawerValues: DrawerValues;
  cancelationStep: number;
  toggleDropdown: () => void;
  handleCancel: () => void;
  handleCloseModal: () => void;
  handleConfirm: () => void;
  optionsHandler: (option: string) => void;
  setIsDrawerOpen: React.Dispatch<React.SetStateAction<boolean>>;
  setIsDetailsDrawerOpen: React.Dispatch<React.SetStateAction<boolean>>;
  setTableDrawer: React.Dispatch<React.SetStateAction<boolean>>;
  setForwardDrawer: React.Dispatch<React.SetStateAction<boolean>>;
}

export const useNotificationOperations =
  (): UseNotificationOperationsReturn => {
    const [isDropdownOpen, setIsDropdownOpen] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isDrawerOpen, setIsDrawerOpen] = useState(false);
    const [isDetailsDrawerOpen, setIsDetailsDrawerOpen] = useState(false);
    const [tableDrawer, setTableDrawer] = useState(false);
    const [forwardDrawer, setForwardDrawer] = useState(false);

    const [drawerValues, setDrawerValues] = useState<DrawerValues>({
      title: "",
      type: "",
    });
    const [cancelationStep, setCancelationStep] = useState(0);

    const toggleDropdown = () => {
      setIsDropdownOpen((prev) => !prev);
    };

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

    const optionsHandler = (option: string) => {
      switch (option) {
        case "Plansız":
          setIsDrawerOpen((prev) => !prev);
          setDrawerValues({
            title: "Plansız Kesinti Oluştur",
            type: "plansız",
          });
          break;
        case "Planlı":
          setIsDrawerOpen((prev) => !prev);
          setDrawerValues({
            title: "Planlı Kesinti Oluştur",
            type: "planlı",
          });
          break;
        case "notif":
          setIsModalOpen((prev) => !prev);
          break;
        case "ayir":
          setTableDrawer((prev) => !prev);
          setDrawerValues({
            title: "Kesintiden Ayır",
            type: "ayir",
          });
          break;
        case "ata":
          setTableDrawer((prev) => !prev);
          setDrawerValues({
            title: "Kesintiye Ata",
            type: "ata",
          });
          break;
        case "data":
          setIsDetailsDrawerOpen((prev) => !prev);
          setDrawerValues({
            title: "TCA423",
            type: "data",
          });
          break;
        case "forward":
          setForwardDrawer((prev) => !prev);
          setDrawerValues({
            title: "Bildirimi Farklı Birime Yönlendir",
            type: "forward",
          });
          break;
        default:
          break;
      }
    };

    return {
      isDropdownOpen,
      isModalOpen,
      isDrawerOpen,
      isDetailsDrawerOpen,
      tableDrawer,
      forwardDrawer,
      drawerValues,
      cancelationStep,
      toggleDropdown,
      handleCancel,
      handleCloseModal,
      handleConfirm,
      optionsHandler,
      setIsDrawerOpen,
      setIsDetailsDrawerOpen,
      setTableDrawer,
      setForwardDrawer,
    };
  };
