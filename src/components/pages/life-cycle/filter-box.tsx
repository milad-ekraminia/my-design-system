import Accordion from "@/components/ui/accordion/accordion";
import { CardColumnWrapper } from "@/components/ui/cards/card-column-wrapper/card-column-wrapper";
import "./life-cycle.scss";
import SelectInput from "@/components/ui/input/select-input/select-input";
import { Input } from "@/components/ui/input/Input";
import { Button } from "@/components/ui/button/button";
import { outageMockData } from "@/helpers/data/life-cycle";
import { OutageTableMockDataType } from "@/types/components/pages/life-cycle";
import Modal from "@/components/ui/modal-wrapper/modal-wrapper";
import DateInput from "@/components/ui/input/date-input/date-input";
import { useState } from "react";

interface FilterBoxProps {
  setOutageNumber: (index: number) => void;
  outageNumber: number | null;
}
const FilterBox = ({ setOutageNumber, outageNumber }: FilterBoxProps) => {
  const [showDateModal, setShowDateModal] = useState(false);
  const [chosenValue, setChosenValue] = useState<number | string | null>(null);
  const selectOptions = [
    {
      displayName: "Kesinti Numarası",
      value: 1,
      id: 1,
    },
    {
      displayName: "OMP ID",
      value: 2,
      id: 2,
    },
    {
      displayName: "CBS ID",
      value: 3,
      id: 3,
    },
    {
      displayName: "Başlangıç Tarihi Seçiniz",
      value: 4,
      id: 4,
    },
    {
      displayName: "Bitiş Tarihi Seçiniz",
      value: 5,
      id: 5,
    },
  ];
  const SelectHandler = (value: string) => {
    if (value == "4" || value == "5") {
      setShowDateModal(true);
    }
    setChosenValue(value);
  };
  return (
    <>
      <CardColumnWrapper
        currentPage={1}
        totalPages={10}
        onPageChange={() => {}}
      >
        <div className="outage-search-box">
          <SelectInput
            label="Filtre Seçenekleri"
            setValue={SelectHandler}
            options={selectOptions}
            placeholder="Kesinti Numarasıyla Ara"
          />
          <Input label="Kesinti ID" placeholder="Kesinti ID'si giriniz" />
          <Button variant="full">Ara</Button>
        </div>

        {outageMockData.map((item: OutageTableMockDataType) => {
          const isSelected = outageNumber === item.outageNumber;
          return (
            <Accordion
              setOutageNumber={setOutageNumber}
              key={item.outageNumber}
              data={item}
              isSelected={isSelected}
            />
          );
        })}
      </CardColumnWrapper>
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
            {chosenValue == 4 ? (
              <DateInput
                // value={todayDate}
                dateFormat="YYYY/MM/DD HH:mm"
                hasTime={false}
                onChange={() => {}}
                label="Başlangıç Tarihi Seçiniz"
              />
            ) : (
              <DateInput
                // value={todayDate}
                dateFormat="YYYY/MM/DD HH:mm"
                hasTime={false}
                onChange={() => {}}
                label="Bitiş Tarihi Seçiniz"
              />
            )}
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

export default FilterBox;
