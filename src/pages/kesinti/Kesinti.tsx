import { DownloadSvg } from "@/assets/icons/download-svg";
import { SearchSvg } from "@/assets/icons/search-svg";
import { SettingSvg } from "@/assets/icons/setting-svg";
import MainLayout from "@/components/layouts/page-layout/main-layout";
import { Button } from "@/components/ui/button/button";
import Card from "@/components/ui/card/card";

import CardsWrapper from "@/components/ui/cards-wrapper/cards-wrapper";
import { Checkbox } from "@/components/ui/check-box/check-box";
import { DropdownWrapper } from "@/components/ui/dropdown-wrapper/drop-down-wrapper";
import { Input } from "@/components/ui/input/Input";
import { Operations } from "@/components/ui/Table/operations/operations";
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
const searchContent = (
  <div className="disa-aktar">
    <div className="second-element"></div>
    <Input leftIcon={<SearchSvg />} placeholder="Arama" />
    <div className="disa-aktar__list">
      <div className="disa-aktar__list-item">
        <Checkbox checked={false} onChange={() => {}} />
        <span>Tümünü Seç</span>
      </div>
      <div className="disa-aktar__list-item">
        <Checkbox checked={false} onChange={() => {}} />
        <span>Tümünü Seç</span>
      </div>
      <div className="disa-aktar__list-item">
        <Checkbox checked={false} onChange={() => {}} />
        <span>Tümünü Seç</span>
      </div>
      <div className="disa-aktar__list-item">
        <Checkbox checked={false} onChange={() => {}} />
        <span>Tümünü Seç</span>
      </div>
      <div className="disa-aktar__list-item">
        <Checkbox checked={false} onChange={() => {}} />
        <span>Tümünü Seç</span>
      </div>
    </div>
  </div>
);

const Kesinti = () => {
  const tableHeader = useCallback(
    () => (
      <div className="table-wrapper__header">
        <span className="table-wrapper__header-title">Bildirimlar listesi</span>

        <div className="table-wrapper__header-actions">
          <Operations />
          <Button onClick={() => {}} leftIcon={<DownloadSvg />}>
            <span className="">Dışa Aktar</span>
          </Button>
          <DropdownWrapper
            title="Listelenecek Sütunlar"
            toggleBtn={<Button leftIcon={<SettingSvg />} variant="secondary" />}
            closeButton={true}
            leftOffset="-250px"
            bottomButtons={
              <div>
                <Button variant="primary">Filtre</Button>
                <Button variant="secondary">Sil</Button>
              </div>
            }
          >
            {searchContent}
          </DropdownWrapper>
        </div>
      </div>
    ),
    []
  );
  return (
    <MainLayout title="Kesinti">
      <CardsWrapper>
        <Card
          title="Devam Eden Plansız Kesinti Sayısı"
          count={360}
          percent="5%"
          periodicCount={300}
        />
        <Card
          title="Devam Eden Planlı Kesinti Sayısı"
          count={12}
          percent="10%"
          periodicCount={5}
        />
        <Card
          title="Enerjilendirilen Kesinti Sayısı"
          count={120}
          percent="10%"
          periodicCount={130}
        />
      </CardsWrapper>
      {/* TODO: CONSIDER REFACTORING TABLE STYLES TO FIT PREVENT ITS OVERFLOW WITH NEW MAIN LAYOUT CHANGES 14JAN */}
      <div style={{ gridColumn: "span 12" , overflow:'auto' }} className="">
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
    </MainLayout>
  );
};

export default Kesinti;
