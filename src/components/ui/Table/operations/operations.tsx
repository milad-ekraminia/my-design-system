import { useState } from "react";
import { ChevronDownSvg } from "@/assets/icons/chevron-down-svg";
import { NoPowerSvg } from "@/assets/icons/no-power-svg";
import { CursurSwipeRightSvg } from "@/assets/icons/cursur-swipe-right-svg";
import { EarthLocationSvg } from "@/assets/icons/earth-location-svg";
import { DocumentSvg } from "@/assets/icons/document-svg";
import { FolderCloseSvg } from "@/assets/icons/folder-close-svg";
import { MinusCalenderSvg } from "@/assets/icons/minus-calender-svg";
import { AddCalenderSvg } from "@/assets/icons/add-calender-svg";
import { ListSvg } from "@/assets/icons/list-svg";
import { Button } from "@/components/ui/button/button";
import { DropdownWrapper } from "@/components/ui/dropdown-wrapper/drop-down-wrapper";
import { NotificationModal } from "@/components/ui/notification-modal/notification-modal";
import { DrawerForms } from "./drawer-forms";
import "./operations.scss";
import { DrawerTable } from "./drawer-table";
import TreeChartModal from "@/components/ui/tree-chart/tree-chart-modal/tree-chart-modal";
const data = [
  {
    id: 1,
    name: "John Doe",
    age: 28,
    occupation: "Software Engineer",
    location: "New York",
    department: "Development",
    salary: "$100,000",
    email: "john.doe@example.com",
    phone: "123-456-7890",
    startDate: "2020-01-15",
    status: "Active",
    status1: "Active",
    status2: "Active",
    status3: "Active",
    status4: "Active",
  },
  {
    id: 1,
    name: "John Doe",
    age: 28,
    occupation: "Software Engineer",
    location: "New York",
    department: "Development",
    salary: "$100,000",
    email: "john.doe@example.com",
    phone: "123-456-7890",
    startDate: "2020-01-15",
    status: "Active",
    status1: "Active",
    status2: "Active",
    status3: "Active",
    status4: "Active",
  },
  {
    id: 1,
    name: "John Doe",
    age: 28,
    occupation: "Software Engineer",
    location: "New York",
    department: "Development",
    salary: "$100,000",
    email: "john.doe@example.com",
    phone: "123-456-7890",
    startDate: "2020-01-15",
    status: "Active",
    status1: "Active",
    status2: "Active",
    status3: "Active",
    status4: "Active",
  },
  {
    id: 1,
    name: "John Doe",
    age: 28,
    occupation: "Software Engineer",
    location: "New York",
    department: "Development",
    salary: "$100,000",
    email: "john.doe@example.com",
    phone: "123-456-7890",
    startDate: "2020-01-15",
    status: "Active",
    status1: "Active",
    status2: "Active",
    status3: "Active",
    status4: "Active",
  },
  {
    id: 1,
    name: "John Doe",
    age: 28,
    occupation: "Software Engineer",
    location: "New York",
    department: "Development",
    salary: "$100,000",
    email: "john.doe@example.com",
    phone: "123-456-7890",
    startDate: "2020-01-15",
    status: "Active",
    status1: "Active",
    status2: "Active",
    status3: "Active",
    status4: "Active",
  },
  {
    id: 1,
    name: "John Doe",
    age: 28,
    occupation: "Software Engineer",
    location: "New York",
    department: "Development",
    salary: "$100,000",
    email: "john.doe@example.com",
    phone: "123-456-7890",
    startDate: "2020-01-15",
    status: "Active",
    status1: "Active",
    status2: "Active",
    status3: "Active",
    status4: "Active",
  },
  {
    id: 1,
    name: "John Doe",
    age: 28,
    occupation: "Software Engineer",
    location: "New York",
    department: "Development",
    salary: "$100,000",
    email: "john.doe@example.com",
    phone: "123-456-7890",
    startDate: "2020-01-15",
    status: "Active",
    status1: "Active",
    status2: "Active",
    status3: "Active",
    status4: "Active",
  },
  {
    id: 1,
    name: "John Doe",
    age: 28,
    occupation: "Software Engineer",
    location: "New York",
    department: "Development",
    salary: "$100,000",
    email: "john.doe@example.com",
    phone: "123-456-7890",
    startDate: "2020-01-15",
    status: "Active",
    status1: "Active",
    status2: "Active",
    status3: "Active",
    status4: "Active",
  },
  {
    id: 1,
    name: "John Doe",
    age: 28,
    occupation: "Software Engineer",
    location: "New York",
    department: "Development",
    salary: "$100,000",
    email: "john.doe@example.com",
    phone: "123-456-7890",
    startDate: "2020-01-15",
    status: "Active",
    status1: "Active",
    status2: "Active",
    status3: "Active",
    status4: "Active",
  },
  {
    id: 1,
    name: "John Doe",
    age: 28,
    occupation: "Software Engineer",
    location: "New York",
    department: "Development",
    salary: "$100,000",
    email: "john.doe@example.com",
    phone: "123-456-7890",
    startDate: "2020-01-15",
    status: "Active",
    status1: "Active",
    status2: "Active",
    status3: "Active",
    status4: "Active",
  },
  {
    id: 1,
    name: "John Doe",
    age: 28,
    occupation: "Software Engineer",
    location: "New York",
    department: "Development",
    salary: "$100,000",
    email: "john.doe@example.com",
    phone: "123-456-7890",
    startDate: "2020-01-15",
    status: "Active",
    status1: "Active",
    status2: "Active",
    status3: "Active",
    status4: "Active",
  },
  {
    id: 1,
    name: "John Doe",
    age: 28,
    occupation: "Software Engineer",
    location: "New York",
    department: "Development",
    salary: "$100,000",
    email: "john.doe@example.com",
    phone: "123-456-7890",
    startDate: "2020-01-15",
    status: "Active",
    status1: "Active",
    status2: "Active",
    status3: "Active",
    status4: "Active",
  },
  {
    id: 1,
    name: "John Doe",
    age: 28,
    occupation: "Software Engineer",
    location: "New York",
    department: "Development",
    salary: "$100,000",
    email: "john.doe@example.com",
    phone: "123-456-7890",
    startDate: "2020-01-15",
    status: "Active",
    status1: "Active",
    status2: "Active",
    status3: "Active",
    status4: "Active",
  },
  {
    id: 1,
    name: "John Doe",
    age: 28,
    occupation: "Software Engineer",
    location: "New York",
    department: "Development",
    salary: "$100,000",
    email: "john.doe@example.com",
    phone: "123-456-7890",
    startDate: "2020-01-15",
    status: "Active",
    status1: "Active",
    status2: "Active",
    status3: "Active",
    status4: "Active",
  },
  {
    id: 1,
    name: "John Doe",
    age: 28,
    occupation: "Software Engineer",
    location: "New York",
    department: "Development",
    salary: "$100,000",
    email: "john.doe@example.com",
    phone: "123-456-7890",
    startDate: "2020-01-15",
    status: "Active",
    status1: "Active",
    status2: "Active",
    status3: "Active",
    status4: "Active",
  },
  {
    id: 1,
    name: "John Doe",
    age: 28,
    occupation: "Software Engineer",
    location: "New York",
    department: "Development",
    salary: "$100,000",
    email: "john.doe@example.com",
    phone: "123-456-7890",
    startDate: "2020-01-15",
    status: "Active",
    status1: "Active",
    status2: "Active",
    status3: "Active",
    status4: "Active",
  },
  {
    id: 1,
    name: "John Doe",
    age: 28,
    occupation: "Software Engineer",
    location: "New York",
    department: "Development",
    salary: "$100,000",
    email: "john.doe@example.com",
    phone: "123-456-7890",
    startDate: "2020-01-15",
    status: "Active",
    status1: "Active",
    status2: "Active",
    status3: "Active",
    status4: "Active",
  },
];

// Column definitions
const columns = [
  { header: "Name", accessorKey: "name" },
  { header: "Age", accessorKey: "age" },
  { header: "Occupation", accessorKey: "occupation" },
  { header: "Location", accessorKey: "location" },
  { header: "Department", accessorKey: "department" },
  { header: "Salary", accessorKey: "salary" },
  { header: "Email", accessorKey: "email" },
  { header: "Phone", accessorKey: "phone" },
  { header: "Start Date", accessorKey: "startDate" },
  { header: "Status", accessorKey: "status" },
  { header: "Status1", accessorKey: "status1" },
  { header: "Status2", accessorKey: "status2" },
  { header: "Status3", accessorKey: "status3" },
  { header: "Status34", accessorKey: "status4" },
];
export const Operations = () => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [tableDrawer, setTableDrawer] = useState(false);
  const [treeChartModal, setTreeChartModal] = useState(false);
  const [modalValues, setModalValues] = useState({
    title: "",
    description: "",
  });
  const [drawerValues, setDrawerValues] = useState({
    title: "",
    description: "",
  });
  const handleCancel = () => {
    console.log("Cancelled!");
    setIsModalOpen(false);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setModalValues({ title: "", description: "" });
  };

  const handleConfirm = () => {
    console.log("Confirmed!");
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
          title: "Plansız",
          description: "",
        });
        break;
      case "Planlı":
        setIsDrawerOpen(!isDrawerOpen);
        setDrawerValues({
          title: "Planlı",
          description: "",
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
              className="dropdown-item disabled"
              onClick={() => {
                optionsHandler("Planlı");
              }}
            >
              <AddCalenderSvg />
              <span>Planlı Kesinti Oluştur</span>
            </button>
          </div>
        )}
      </button>
      <button
        className="menu-item"
        onClick={() => {
          optionsHandler("notif");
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
        className="menu-item"
        onClick={() => {
          optionsHandler("table");
        }}
      >
        <div className="menu-item-text">
          <div className="menu-item-text-title">
            <CursurSwipeRightSvg />
            <span>Kesintiden Ayır</span>
          </div>
        </div>
      </button>
      <button
        className="menu-item"
        onClick={() => {
          optionsHandler("tree");
        }}
      >
        <div className="menu-item-text">
          <div className="menu-item-text-title">
            <EarthLocationSvg />
            <span>Bildirimi Haritada Göster</span>
          </div>
        </div>
      </button>
      <button className="menu-item">
        <div className="menu-item-text">
          <div className="menu-item-text-title">
            <DocumentSvg />
            <span>Bildirimi Detayına Git</span>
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
            <span> Bildirimi İptal Et</span>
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
            <div className="operation-title-amount">6 Bildirim</div>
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
        submitButtonText="Confirm"
        cancelButtonText="Cancel"
      >
        <p>This is an additional message in the modal.</p>
      </NotificationModal>
      <DrawerForms
        title={drawerValues.title}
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
        data={data}
        columns={columns}
      />
      <TreeChartModal isOpen={treeChartModal} setIsOpen={setTreeChartModal} />
    </>
  );
};
