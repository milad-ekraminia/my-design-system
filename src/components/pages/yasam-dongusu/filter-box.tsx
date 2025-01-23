import Accordion from "@/components/ui/accordion/accordion";
import { CardColumnWrapper } from "@/components/ui/card-column-wrapper/card-column-wrapper";
import "./yasam-dongusu.scss";
import SelectInput from "@/components/ui/select-input/select-input";
import { Input } from "@/components/ui/input/Input";
import { Button } from "@/components/ui/button/button";
interface kesintiMockDataType {
  kesintiNumber: number;
  ompId: number;
  gisId: number;
  kesintiStartDate: string;
  kesintiEndDate: string;
}

interface FilterBoxProps {
  setKesintiNumber: (index: number) => void;
  kesintiNumber: number | null;
}
const kesintiMockData: kesintiMockDataType[] = [
  {
    kesintiNumber: 16792,
    ompId: 156421,
    gisId: 789111,
    kesintiStartDate: "02-02-2024 15:03",
    kesintiEndDate: "02-06-2024 15:03",
  },
  {
    kesintiNumber: 1964,
    ompId: 558421,
    gisId: 78331,
    kesintiStartDate: "02-10-2024 15:03",
    kesintiEndDate: "02-10-2024 15:03",
  },
  {
    kesintiNumber: 16744,
    ompId: 156421,
    gisId: 789111,
    kesintiStartDate: "26-01-2024 15:03",
    kesintiEndDate: "16-11-2024 15:03",
  },
  {
    kesintiNumber: 5548,
    ompId: 65659,
    gisId: 789325,
    kesintiStartDate: "30-02-2024 15:03",
    kesintiEndDate: "22-06-2024 15:03",
  },
  {
    kesintiNumber: 55241,
    ompId: 77481,
    gisId: 33251,
    kesintiStartDate: "20-07-2024 15:03",
    kesintiEndDate: "21-08-2024 15:03",
  },
];

const selectOptions = [
  {
    displayName: "121584",
    value: 121584,
    id: 1,
  },
  {
    displayName: "44845",
    value: 44845,
    id: 2,
  },
  {
    displayName: "77484",
    value: 77484,
    id: 3,
  },
];
const FilterBox = ({ setKesintiNumber, kesintiNumber }: FilterBoxProps) => {
  return (
    <CardColumnWrapper
      title="Filtre Seçenekleri"
      currentPage={1}
      totalPages={10}
      onPageChange={() => {}}
    >
      <div className="kesinti-search-box">
        <SelectInput
          label="Filtre Seçenekleri"
          setValue={() => {}}
          options={selectOptions}
          placeholder="Kesinti Numarasıyla Ara"
        />
        <Input label="Kesinti ID" placeholder="Kesinti ID'si girin"/>
        <Button variant="full">Ara</Button>
      </div>

      {kesintiMockData.map((item: kesintiMockDataType) => {
        const isSelected = kesintiNumber === item.kesintiNumber;
        return (
          <Accordion
            setKesintiNumber={setKesintiNumber}
            key={item.kesintiNumber}
            data={item}
            isSelected={isSelected}
          />
        );
      })}
    </CardColumnWrapper>
  );
};

export default FilterBox;
