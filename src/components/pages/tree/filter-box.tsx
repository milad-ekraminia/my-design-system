import Accordion from "@/components/ui/accordion/accordion";
import { CardColumnWrapper } from "@/components/ui/card-column-wrapper/card-column-wrapper";
import "./yasam-dongusu.scss";
import SelectInput from "@/components/ui/select-input/select-input";
import { Input } from "@/components/ui/input/Input";
import { Button } from "@/components/ui/button/button";
import { kesintiMockData } from "@/helpers/data/yasam-dongusu";
import { KesintiMockDataType } from "@/types/components/pages/yasam-dongusu";

interface FilterBoxProps {
  setKesintiNumber: (index: number) => void;
  kesintiNumber: number | null;
}
const TreeFilterBox = ({ setKesintiNumber, kesintiNumber }: FilterBoxProps) => {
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
  return (
    <CardColumnWrapper currentPage={1} totalPages={10} onPageChange={() => {}}>
      <div className="kesinti-search-box">
        <SelectInput
          label="Filtre Seçenekleri"
          setValue={() => {}}
          options={selectOptions}
          placeholder="Kesinti Numarasıyla Ara"
        />
        <Input label="Kesinti ID" placeholder="Kesinti ID'si girin" />
        <Button variant="full">Ara</Button>
      </div>

      {kesintiMockData.map((item: KesintiMockDataType) => {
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

export default TreeFilterBox;
