import { AddCalenderSvg } from "@/assets/icons/add-calender-svg";
import { Button } from "@/components/ui/button/button";
import SelectInput from "@/components/ui/select-input/select-input";
import Table from "@/components/ui/Table/table";
import { useCallback } from "react";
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
];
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
export const RaporlarTable = () => {
  const tableHeader = useCallback(
    () => (
      <div className="table-wrapper__header">
        <span className="table-wrapper__header-title">Rapor Önizleme</span>
      </div>
    ),
    []
  );
  return (
    <div className="raporlar-table-wrapper">
      <div className="raporlar-header">
        <div className="">
          <SelectInput
            setValue={() => {}}
            options={selectOptions}
            placeholder="Tablo-1"
          />
          <Button variant="secondary" leftIcon={<AddCalenderSvg />}>
            <span className="">Tarih Seçiniz</span>
          </Button>
        </div>
        <div className="">
          <Button variant="secondary">
            <span className="">E-Mail Gönder</span>
          </Button>
          <Button variant="primary" >İndir</Button>
        </div>
      </div>
      <Table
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
        headerChildren={tableHeader()}
      />
    </div>
  );
};
