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
import Modal from "@/components/ui/modal-wrapper/modal-wrapper";
import DateInput from "@/components/ui/input/date-input/date-input";

export const ReportsTable = () => {
  const [showDateModal, setShowDateModal] = useState(false);
  const [tableValue, setTableValue] = useState(reportsTableOptions[0]?.value);
  const [reportsValue, setReportsValue] = useState(
    reportsDateOptions[0]?.value
  );
  const tableSelectHandler = (value: string) => {
    setTableValue(Number(value));
  };
  const dateSelectHandler = (value: string) => {
    if(value == "4" ) {
      setShowDateModal(true);
    }
    setReportsValue(Number(value));
  };

  return (
    <>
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
          </div>
          <div className="box">
            <Button variant="secondary">E-Mail Gönder</Button>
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
      <Modal
        isOpen={showDateModal}
        onClose={() => setShowDateModal(false)}
        modalSize="md"
      >
        <div className="reports-date__modal">
          <div className="reports-date__modal-header">
            <h2 className="title">Takvimden Seç</h2>
          </div>
          <div className="reports-date__modal-body">
            <DateInput
              // value={todayDate}
              dateFormat="YYYY/MM/DD HH:mm"
              hasTime={false}
              onChange={() => {}}
              label="Başlangıç Tarihi Seçiniz"
            />
            <DateInput
              // value={todayDate}
              dateFormat="YYYY/MM/DD HH:mm"
              hasTime={false}
              onChange={() => {}}
              label="Bitiş Tarihi Seçiniz"
            />
          </div>
          <div className="reports-date__modal-footer">
            <Button variant="secondary" onClick={() => setShowDateModal(false)}>
              İptal Et
            </Button>
            <Button variant="primary" onClick={() => setShowDateModal(false)}>
              Kaydet
            </Button>
          </div>
        </div>
      </Modal>
    </>
  );
};
