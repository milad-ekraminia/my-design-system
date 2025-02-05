import "./raporlar-table.scss";
import { Button } from "@/components/ui/button/button";
import DateInput from "@/components/ui/date-input/date-input";
import SelectInput from "@/components/ui/select-input/select-input";
import Table from "@/components/ui/Table/table";
import { useCallback } from "react";
const data = [
  {
    id: 1,
    name: "12345",
    age: 1,
    occupation: "Diyarbakır",
    location: "Kayapınar",
    department: "DM-KÖK",
    salary: "56658-DM/KÖK",
    email: "Dağıtım",
    phone: "Uzun",
    startDate: "Dışsal",
    status: "Dışsal",
    status1: "Active",
    status2: "Active",
    status3: "Active",
    status4: "Active",
  },
  {
    id: 2,
    name: "12345",
    age: 2,
    occupation: "Diyarbakır",
    location: "Kayapınar",
    department: "DM-KÖK",
    salary: "56658-DM/KÖK",
    email: "Dağıtım",
    phone: "Uzun",
    startDate: "Dışsal",
    status: "Hayir",
    status1: "Active",
    status2: "Active",
    status3: "Active",
    status4: "Active",
  },
  {
    id: 3,
    name: "12345",
    age: 1,
    occupation: "Diyarbakır",
    location: "Kayapınar",
    department: "DM-KÖK",
    salary: "56658-DM/KÖK",
    email: "Dağıtım",
    phone: "Uzun",
    startDate: "Dışsal",
    status: "Dışsal",
    status1: "Active",
    status2: "Active",
    status3: "Active",
    status4: "Active",
  },
];
const columns = [
  { header: "Kesinti Kodu", accessorKey: "name" },
  { header: "Kademe", accessorKey: "age" },
  { header: "İl", accessorKey: "occupation" },
  { header: "İlçe", accessorKey: "location" },
  { header: "Department", accessorKey: "department" },
  { header: "Şebeke Unsuru Kodu", accessorKey: "salary" },
  { header: "Kaynağa Göre", accessorKey: "email" },
  { header: "Süreye Göre", accessorKey: "phone" },
  { header: "Sebebe Göre", accessorKey: "startDate" },
  { header: "Süreye Göre", accessorKey: "status" },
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
        <div className="raporlar-header-box">
          <SelectInput
            setValue={() => {}}
            options={selectOptions}
            placeholder="Tablo-1"
          />
          <DateInput />
        </div>
        <div className="raporlar-header-box">
          <Button variant="secondary">
            <span className="">E-Mail Gönder</span>
          </Button>
          <Button variant="primary">İndir</Button>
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
