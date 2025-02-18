import "./reports.scss";
import { Button } from "@/components/ui/button/button";
import DateInput from "@/components/ui/input/date-input/date-input";
import SelectInput from "@/components/ui/input/select-input/select-input";
import Table from "@/components/ui/Table/table";
import TableHeader from "./table-header";
import { reportsColumns, reportsData } from "@/helpers/data/reports";
import { getTodayDate } from "@/helpers/get-today-date";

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

const todayDate = getTodayDate();
export const ReportsTable = () => {
  return (
    <div className="reports-table">
      <div className="reports-table__header">
        <div className="box">
          <SelectInput
            setValue={() => {}}
            options={selectOptions}
            placeholder="Tablo-1"
          />
          <DateInput value={todayDate} onChange={() => {}} />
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
        isLoading={false}
        renderLoading={() => <div>Loading...</div>}
        maxHeight="400px"
        headerChildren={<TableHeader />}
      />
    </div>
  );
};
