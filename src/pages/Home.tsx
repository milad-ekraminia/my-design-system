import SelectInput from "@/components/ui/select-input/SelectInput";
import "./home.scss";
import { Button } from "@/components/ui/button/Button";
import { useState } from "react";
import { NotificationModal } from "@/components/ui/notification-modal/NotificationModal";
import { Input } from "@/components/ui/input/Input";
import { CloseSvg } from "@/assets/icons/close-svg";
import { AlertSvg } from "@/assets/icons/alert-svg";
import Table from "@/components/ui/Table/table";
import { DropdownWrapper } from "@/components/ui/dropdown-wrapper/DropDownWrapper";
import { FilterSvg } from "@/assets/icons/filter-svg";
const Home = () => {
  const [isModalOpen, setModalOpen] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
    setError(""); // Clear error on change
  };

  const handleBlur = () => {
    if (inputValue.trim() === "") {
      setError("This field is required.");
    }
  };
  const handleOpenModal = () => {
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
  };

  const handleConfirm = () => {
    console.log("Confirmed!");
    setModalOpen(false);
  };

  const handleCancel = () => {
    console.log("Cancelled!");
    setModalOpen(false);
  };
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
  const filterContent = (
    <div className="filter-content">
      <p>Filter Options Here</p>
      {/* Add filter options as needed */}
    </div>
  );
  return (
    <div className="home-container">
      <SelectInput title="Test" name="test" />
      <a href="#">test</a>
      <Button onClick={handleOpenModal}>Open Notification Modal</Button>
      <Button variant="primary">primary</Button>
      <Button variant="secondary">secondary</Button>
      <NotificationModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        title="Action Required"
        description="Please confirm your action."
        onConfirm={handleConfirm}
        onCancel={handleCancel}
        submitButtonText="Confirm"
        cancelButtonText="Cancel"
      >
        <p>This is an additional message in the modal.</p>
      </NotificationModal>
      <Input
        id="username"
        name="username"
        label="Username"
        value={inputValue}
        onChange={handleChange}
        onBlur={handleBlur}
        leftIcon={<CloseSvg />}
        rightIcon={<AlertSvg />}
        error={error}
        placeholder="Enter your username"
      />
      <DropdownWrapper
        toggleBtn={<FilterSvg />}
        closeButton={true}
        bottomButtons={<button>Apply Filter</button>}
      >
        {filterContent}
      </DropdownWrapper>
      <div style={{ padding: "5px", width: "90%", margin: "auto" }}>
        <Table
          title="Bildirimlar listesi"
          data={data}
          columns={columns}
          rowBgColor="bg-light"
          headerBgColor="bg-dark"
          headerTextColor="text-white"
          hideHeader={false}
          openmasterdetail={false}
          isLoading={false}
          renderLoading={() => <div>Loading...</div>}
          maxHeight="400px"
        />
      </div>
    </div>
  );
};

export default Home;
