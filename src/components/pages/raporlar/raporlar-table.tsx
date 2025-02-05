import "./raporlar-table.scss";
import { Button } from "@/components/ui/button/button";
import DateInput from "@/components/ui/date-input/date-input";
import SelectInput from "@/components/ui/select-input/select-input";
import Table from "@/components/ui/Table/table";
import TableHeader from "./table-header";
import { raporlarColumns, raporlarData } from "@/helpers/data/raporlar";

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
        data={raporlarData}
        columns={raporlarColumns}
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
