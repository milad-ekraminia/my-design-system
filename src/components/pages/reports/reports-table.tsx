import "./reports.scss";
import { Button } from "@/components/ui/button/button";
import SelectInput from "@/components/ui/input/select-input/select-input";
import Table from "@/components/ui/Table/table";
import TableHeader from "./table-header";
import {
  reportsColumns,
  reportsData,
  reportsDateOptions,
  reportsTableOptions,
} from "@/helpers/data/reports";
import { useState } from "react";
import DateInput from "@/components/ui/input/date-input/date-input";
import { useTableColumns } from "@/hooks/use-table-columns";

export const ReportsTable = () => {
  const [tableValue, setTableValue] = useState(reportsTableOptions[0]?.value);
  const [reportsValue, setReportsValue] = useState(
    reportsDateOptions[0]?.value
  );
  const tableSelectHandler = (value: string) => {
    setTableValue(Number(value));
  };
  const dateSelectHandler = (value: string) => {
    setReportsValue(Number(value));
  };
  const { columnOrder, setColumnOrder, effectiveColumns } = useTableColumns({
    tableName: "ReportsTable",
    allColumns: reportsColumns,
  });
  return (
    <div className="reports-table">
      <div className="reports-table__header">
        <div className="box">
          <SelectInput
            setValue={tableSelectHandler}
            options={reportsTableOptions}
            placeholder="Tablo-1"
            selected={tableValue}
          />
          <SelectInput
            setValue={dateSelectHandler}
            options={reportsDateOptions}
            placeholder="Tablo-1"
            selected={reportsValue}
          />
          {reportsValue == 4 ? (
            <>
              <DateInput
                dateFormat="YYYY/MM/DD"
                hasTime={false}
                onChange={() => {}}
                placeHolder="Başlangıç Tarihi Seçiniz"
              />
              <DateInput
                dateFormat="YYYY/MM/DD "
                hasTime={false}
                onChange={() => {}}
                placeHolder="Bitiş Tarihi Seçiniz"
              />
            </>
          ) : null}
        </div>
        <div className="box">
          <Button variant="secondary">E-Mail Gönder</Button>
          <Button variant="primary">İndir</Button>
        </div>
      </div>
      <Table
        data={reportsData}
        columns={effectiveColumns}
        isLoading={false}
        renderLoading={() => <div>Loading...</div>}
        maxHeight="400px"
        headerChildren={<TableHeader />}
        columnOrder={columnOrder}
        setColumnOrder={setColumnOrder}
      />
    </div>
  );
};
