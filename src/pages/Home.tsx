import { useState } from "react";
import Card from "@/components/ui/card/Card";
import MainLayout from "@/components/layouts/pages/main-layout";
import CardsWrapper from "@/components/ui/cards-wrapper/cards-wrapper";
import TreeChartModal from "@/components/ui/tree-chart/tree-chart-modal/tree-chart-modal";
import SelectInput from "@/components/ui/select-input/SelectInput";
const Home = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
    setError("");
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

  const selectOptions = [
    {
      displayName: "Test 1",
      value: 1,
      id: 1,
    },
    {
      displayName: "Test 2",
      value: 2,
      id: 2,
    },
    {
      displayName: "Test 3",
      value: 3,
      id: 3,
    },
  ];
  const [showSideBarModal, setShowSideBarModal] = useState(false);
  return (
    <MainLayout title="Home">
      <CardsWrapper>
        <Card
          title="Aktif Bildirim Sayısı"
          count={360}
          percent="5%"
          periodicCount={250}
        />
        <Card
          title="Aktif Bildirim Sayısı"
          count={360}
          percent="5%"
          periodicCount={250}
        />
        <Card
          title="Aktif Bildirim Sayısı"
          count={360}
          percent="5%"
          periodicCount={250}
        />
      </CardsWrapper>
      <button onClick={() => setIsModalOpen(true)}>Open Modal</button>
      <TreeChartModal isOpen={isModalOpen} setIsOpen={setIsModalOpen} />
      <SelectInput options={selectOptions} setValue={() => {}} label="test-label" placeholder="its up to you" />
    </MainLayout>
  );
};

export default Home;
