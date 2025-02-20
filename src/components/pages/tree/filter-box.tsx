import Accordion from "@/components/ui/accordion/accordion";
import { CardColumnWrapper } from "@/components/ui/cards/card-column-wrapper/card-column-wrapper";
//todo MIlad : fix this later
// import "./yasam-dongusu.scss";
import { Input } from "@/components/ui/input/Input";
import { Button } from "@/components/ui/button/button";
import SelectInput from "@/components/ui/input/select-input/select-input";
import { outageMockData } from "@/helpers/data/life-cycle";
import { OutageTableMockDataType } from "@/types/components/pages/life-cycle";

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
        <Input label="Kesinti ID" placeholder="Kesinti ID'si giriniz" />
        <Button variant="full">Ara</Button>
      </div>

      {outageMockData.map((item: OutageTableMockDataType) => {
        const isSelected = kesintiNumber === item.outageNumber;
        return (
          <Accordion
            setOutageNumber={setKesintiNumber}
            key={item.outageNumber}
            data={item}
            isSelected={isSelected}
          />
        );
      })}
    </CardColumnWrapper>
  );
};

export default TreeFilterBox;
