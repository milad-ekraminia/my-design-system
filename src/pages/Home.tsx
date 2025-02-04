import { useState } from "react";
import { NotificationModal } from "@/components/ui/notification-modal/notification-modal";
import { CloseSvg } from "@/assets/icons/close-svg";
import { AlertSvg } from "@/assets/icons/alert-svg";
import Table from "@/components/ui/Table/table";
import Tabs from "@/components/ui/tabs/tabs";
import MainLayout from "@/components/layouts/page-layout/main-layout";
import { FileUploader } from "@/components/ui/file-uploader/file-uploader";
import CardsWrapper from "@/components/ui/cards-wrapper/cards-wrapper";

import "./home.scss";
import Card from "@/components/ui/card/card";
import { Input } from "@/components/ui/input/Input";
import Drawer from "@/components/ui/drawer/drawer";
import SelectInput from "@/components/ui/select-input/select-input";
import Stepper from "@/components/ui/stepper/stepper";

import Accordion from "@/components/ui/accordion/accordion";
import { BellRingingSvg } from "@/assets/icons/bell-ringing-svg";
import { DatabaseSvg } from "@/assets/icons/database-svg";
import { StackedServersSvg } from "@/assets/icons/stacked-servers-svg";
import { TasklistAnalyticsSvg } from "@/assets/icons/tasklist-analytics-svg";
import { LineChartSvg } from "@/assets/icons/line-chart-svg";
import MyResponsiveLine from "@/components/ui/line-chart/line-chart";
import { ResponsiveLine } from "@nivo/line";
import { AddNewUser } from "@/components/pages/ayarlar/add-new-user";
import { Checkbox } from "@/components/ui/check-box/check-box";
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
    console.log("Confirmed!");
    setIsModalOpen(false);
  };

  const handleCancel = () => {
    console.log("Cancelled!");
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
  return (
    <MainLayout title="Home">
      <h1>test</h1>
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
        <SelectInput
          label="Dropdown"
          setValue={() => {}}
          options={selectOptions}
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
          backgroundColor: "#fff",
        }}
      >
        <AddNewUser />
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
      <div style={{ width: "900px", height: "500px" }}>
        <h1>chart</h1>
        <ResponsiveLine
          data={lineChartData}
          margin={{ top: 50, right: 110, bottom: 50, left: 60 }}
          xScale={{ type: "point" }}
          yScale={{
            type: "linear",
            min: "auto",
            max: "auto",
            stacked: true,
            reverse: false,
          }}
          yFormat=" >-.2f"
          axisTop={null}
          axisRight={null}
          axisBottom={{
            tickSize: 5,
            tickPadding: 5,
            tickRotation: 0,
            legend: "transportation",
            legendOffset: 36,
            legendPosition: "middle",
            truncateTickAt: 0,
          }}
          axisLeft={{
            tickSize: 5,
            tickPadding: 5,
            tickRotation: 0,
            legend: "count",
            legendOffset: -40,
            legendPosition: "middle",
            truncateTickAt: 0,
          }}
          enableGridX={false}
          enablePoints={false}
          pointSize={20}
          pointColor={{ theme: "background" }}
          pointBorderWidth={2}
          pointBorderColor={{ from: "serieColor" }}
          pointLabel="data.yFormatted"
          pointLabelYOffset={-12}
          enableTouchCrosshair={true}
          useMesh={true}
          legends={[
            {
              anchor: "bottom-right",
              direction: "column",
              justify: false,
              translateX: 100,
              translateY: 0,
              itemsSpacing: 0,
              itemDirection: "left-to-right",
              itemWidth: 80,
              itemHeight: 20,
              itemOpacity: 0.75,
              symbolSize: 12,
              symbolShape: "circle",
              symbolBorderColor: "rgba(0, 0, 0, .5)",
              effects: [
                {
                  on: "hover",
                  style: {
                    itemBackground: "rgba(0, 0, 0, .03)",
                    itemOpacity: 1,
                  },
                },
              ],
            },
          ]}
        />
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
    </MainLayout>
  );
};

export default Home;
