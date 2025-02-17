import "./reports.scss";
import { Button } from "@/components/ui/button/button";
import DateInput from "@/components/ui/cards/date-input/date-input";
import SelectInput from "@/components/ui/input/select-input/select-input";
import Table from "@/components/ui/Table/table";
import TableHeader from "./table-header";
import { reportsColumns, reportsData } from "@/helpers/data/reports";
import { useState } from "react";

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
export const ReportsTable = () => {
  const [selectTable, setSelectTable] = useState<number | undefined>(undefined);
  return (
    <div className="reports-table">
      <div className="reports-table__header">
        <div className="box">
          <SelectInput
            selectedOption={selectTable}
            setSelectedOption={setSelectTable}
            setValue={() => {}}
            options={selectOptions}
            placeholder="Tablo-1"
          />
          <DateInput />
        </div>
        <div className="box">
          <Button variant="secondary">
            <span className="">E-Mail Gönder</span>
          </Button>
          <Button variant="primary">İndir</Button>
        </div>
      </div>
      <Table
        data={reportsData}
        columns={reportsColumns}
        rowBgColor="bg-light"
        headerBgColor="bg-dark"
        headerTextColor="text-white"
        hideHeader={false}
        openmasterdetail={false}
        isLoading={false}
        renderLoading={() => <div>Loading...</div>}
        maxHeight="400px"
        headerChildren={<TableHeader />}
      />
    </div>
  );
};
