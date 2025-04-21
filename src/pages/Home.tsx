import { useState } from "react";
import { NotificationModal } from "@/components/ui/notification/notification-modal/notification-modal";
import { CloseSvg } from "@/assets/icons/close-svg";
import { AlertSvg } from "@/assets/icons/alert-svg";
import Table from "@/components/ui/Table/table";
import Tabs from "@/components/ui/tabs/tabs";
import MainLayout from "@/components/layouts/page-layout/main-layout";
import { FileUploader } from "@/components/ui/input/file-uploader/file-uploader";
import CardsWrapper from "@/components/ui/cards/cards-wrapper/cards-wrapper";

import "./home.scss";
import Card from "@/components/ui/cards/card";
import { Input } from "@/components/ui/input/Input";
import Drawer from "@/components/ui/drawer/drawer";
import SelectInput from "@/components/ui/input/select-input/select-input";
import Stepper from "@/components/ui/stepper/stepper";

import Accordion from "@/components/ui/accordion/accordion";
import { BellRingingSvg } from "@/assets/icons/bell-ringing-svg";
import { DatabaseSvg } from "@/assets/icons/database-svg";
import { StackedServersSvg } from "@/assets/icons/stacked-servers-svg";
import { TasklistAnalyticsSvg } from "@/assets/icons/tasklist-analytics-svg";
import { LineChartSvg } from "@/assets/icons/line-chart-svg";
import { PortalDropdownWrapper } from "@/components/ui/dropdown/portal-dropdown-wrapper/portal-dropdown-wrapper";
import { SettingSvg } from "@/assets/icons/setting-svg";
import { Button } from "@/components/ui/button/button";
import { Checkbox } from "@/components/ui/input/check-box/check-box";
import { CheckIconSvg } from "@/assets/icons/check-svg";
import { TikSvg } from "@/assets/icons/tik-svg";
import { useToast } from "@/providers/toast-provider";
import { Loader } from "@/components/ui/loader/loader";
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
  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const handleConfirm = () => {
    setIsModalOpen(false);
  };

  const handleCancel = () => {
    setIsModalOpen(false);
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

  const testTabs = [
    {
      title: "Test 1",
      id: 1,
      value: "Test-1",
      active: false,
    },
    {
      title: "Test 2",
      value: "Test-2",
      id: 1,
      active: false,
    },
  ];
  const [showSideBarModal, setShowSideBarModal] = useState(false);
  const [activeTab, setActiveTab] = useState<string>("Test-1");
  const steps = [
    { icon: <BellRingingSvg />, label: "Bildirim Detayları" },
    { icon: <DatabaseSvg />, label: "Kesinti Detayları" },
    { icon: <StackedServersSvg />, label: "Etkilenen Tesisatlar" },
    { icon: <TasklistAnalyticsSvg />, label: "Raporlara Etkisi" },
    { icon: <LineChartSvg />, label: "Mutabakat" },
  ];
  const [activeStep, setActiveStep] = useState<number>();

  const lineChartData: Array<{
    id: string | number;
    data: Array<{
      x: number | string | Date;
      y: number | string | Date;
    }>;
  }> = [
    {
      id: 1,
      data: [
        { x: "2023-01-01", y: 50 },
        { x: "2023-02-01", y: 75 },
        { x: "2023-03-01", y: 60 },
        { x: "2023-04-01", y: 90 },
      ],
    },
    {
      id: 2,
      data: [
        { x: "2023-01-01", y: 40 },
        { x: "2023-02-01", y: 65 },
        { x: "2023-03-01", y: 70 },
        { x: "2023-04-01", y: 85 },
      ],
    },
  ];
  const [treeChartModal, setTreeChartModal] = useState(false);
  const { showToast } = useToast();
  return (
    <MainLayout title="Home">
      <h1>test</h1>
      <CheckIconSvg />
      <TikSvg />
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
      <div className="test-classes">
        <button onClick={() => showToast("Operation successful!", "success")}>
          Show Success Toast
        </button>
      </div>
      <div className="test-classes">
        <PortalDropdownWrapper
          title="Listelenecek Sütunlar"
          toggleBtn={<Button leftIcon={<SettingSvg />} variant="secondary" />}
          closeButton={true}
          leftOffset={0}
          bottomButtons={
            <div>
              <Button variant="primary">Filtre</Button>
              <Button variant="secondary">Sil</Button>
            </div>
          }
        >
          <div>heloooooo</div>
        </PortalDropdownWrapper>
      </div>
      <div className="test-classes">
        <SelectInput
          label="Dropdown"
          setValue={() => {}}
          options={selectOptions}
        />
      </div>
      <div className="test-classes">
        <Button
          variant="primary"
          onClick={() => {
            setTreeChartModal(true);
          }}
        >
          tree chart
        </Button>
      </div>
      <div
        style={{
          padding: "5px",
          width: "100%",
          margin: "auto",
          gridColumn: "span 12",
          display: "flex",
          flexDirection: "column",
          gap: "10px",
          alignItems: "center",
          backgroundColor: "#fff",
        }}
      >
        {/* <AddNewUser /> */}
      </div>
      <div
        style={{
          padding: "5px",
          width: "100%",
          margin: "auto",
          gridColumn: "span 12",
          display: "flex",
          flexDirection: "column",
          gap: "10px",
          alignItems: "center",
          backgroundColor: "#fff",
        }}
      >
        <Checkbox label="Tam Kontrol" onChange={() => {}} checked={false} />
      </div>
      <div className="test-classes">
        <Accordion />
      </div>
      <div className="test-classes">
        <Tabs activeTab={activeTab} tabs={testTabs} onTabClick={setActiveTab} />
      </div>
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
      <div className="test-classes">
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
      </div>
      <div
        style={{
          padding: "5px",
          width: "100%",
          margin: "auto",
          gridColumn: "span 12",
          display: "flex",
          flexDirection: "column",
          gap: "10px",
          alignItems: "center",
        }}
      >
        <Table
          title="Bildirimler listesi"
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
        <FileUploader />
        <button
          onClick={() => {
            setShowSideBarModal(true);
          }}
        >
          open
        </button>
        <Drawer
          isOpen={showSideBarModal}
          onClose={() => setShowSideBarModal(false)}
          title="Kesintiye Ata"
        >
          <Table
            title="Bildirimler listesi"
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
            showButtons={false}
          />
        </Drawer>
      </div>
      <div className="test-classes">
        <SelectInput
          options={selectOptions}
          setValue={() => {}}
          label="test-label"
          placeholder="test placeholder"
        />
      </div>
      <div
        style={{
          padding: "5px",
          width: "100%",
          margin: "auto",
          gridColumn: "span 12",
          display: "flex",
          flexDirection: "column",
          gap: "10px",
          alignItems: "center",
        }}
      >
        <Stepper
          steps={steps}
          status="active"
          activeStep={activeStep}
          onClick={(index) => setActiveStep(index)}
        />
      </div>
      <div
        className=""
        style={{
          width: "100%",
          height: "100%",
          position: "fixed",
          left: "50%",
          top: "50%",
          transform: "translate(-50%,-50%)",
        }}
      >
        <Loader />
      </div>
    </MainLayout>
  );
};

export default Home;
