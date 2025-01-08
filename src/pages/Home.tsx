import SelectInput from "@/components/ui/select-input/SelectInput";
import "./home.scss";
import { Button } from "@/components/ui/button/Button";
import { useState } from "react";
import { NotificationModal } from "@/components/ui/notification-modal/NotificationModal";
import { Input } from "@/components/ui/input/Input";
import { CloseSvg } from "@/assets/icons/close-svg";
import { AlertSvg } from "@/assets/icons/alert-svg";
import Table from "@/components/ui/Table/table";
import Tabs from "@/components/ui/tabs/Tabs";
import Card from "@/components/ui/card/Card";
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
    },
    {
      id: 2,
      name: "Jane Smith",
      age: 34,
      occupation: "Designer",
      location: "San Francisco",
      department: "Design",
      salary: "$85,000",
      email: "jane.smith@example.com",
      phone: "987-654-3210",
      startDate: "2019-05-22",
      status: "Active",
    },
    {
      id: 3,
      name: "Sam Wilson",
      age: 23,
      occupation: "Product Manager",
      location: "Los Angeles",
      department: "Product",
      salary: "$95,000",
      email: "sam.wilson@example.com",
      phone: "456-789-0123",
      startDate: "2021-03-10",
      status: "Inactive",
    },
    {
      id: 4,
      name: "Alice Johnson",
      age: 29,
      occupation: "Data Scientist",
      location: "Chicago",
      department: "Data",
      salary: "$110,000",
      email: "alice.johnson@example.com",
      phone: "321-654-0987",
      startDate: "2018-09-30",
      status: "Active",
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
  ];
  return (
    <div className="home-container">
      <SelectInput label="Dropdown" setValue={() => {}} options={[]} />
      <Tabs activeTab="Test 2" onTabClick={() => {}} />
      <Card />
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
      {/* <div style={{ padding: "5px", width: "90%", margin: "auto" }}>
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
      </div> */}
    </div>
  );
};

export default Home;
