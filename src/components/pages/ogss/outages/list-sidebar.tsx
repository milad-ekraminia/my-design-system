import { DownloadSvg } from "@/assets/icons/download-svg";
import { RefreshSvg } from "@/assets/icons/refresh-svg";
import { Button } from "@/components/ui/button/button";
import { Input } from "@/components/ui/input/Input";
import SelectInput from "@/components/ui/input/select-input/select-input";
import Tabs from "@/components/ui/tabs/tabs";
import { useState } from "react";
import { ListItem } from "./list-item";
import Pagination from "@/components/ui/Table/pagination/Pagination";

const tabs = [
  { id: 0, title: "Aktif Kesintiler", active: true, value: "active" },
  { id: 1, title: "Pasif Kesintiler", active: false, value: "passive" },
];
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
    displayName: "Başlangıç-Bitiş Tarihi Seçiniz",
    value: 4,
    id: 4,
  },
];
export const ListSideBar = ({
  activeItem,
  itemClickHandler,
}: {
  activeItem: any;
  itemClickHandler: any;
}) => {
  const [activeTab, setActiveTab] = useState("active");
  const [chosenValue, setChosenValue] = useState<number>(
    selectOptions[0].value
  );
  const SelectHandler = (value: string) => {
    setChosenValue(Number(value));
  };
  return (
    <div className="list-sidebar">
      <div className="tab-container">
        <Tabs tabs={tabs} activeTab={activeTab} onTabClick={setActiveTab} />
      </div>
      <div className="list-sidebar__filter-section">
        <SelectInput
          setValue={SelectHandler}
          options={selectOptions}
          placeholder="Filtre Seçenekleri"
          selected={chosenValue}
        />
        <Input placeholder={`Kesinti ID`} />
        <Button variant="primary">Ara</Button>
      </div>
      {/*  <div className="list-sidebar__actions">
        <Button variant="secondary">
          <DownloadSvg stroke="#344054" />
        </Button>
        <Button variant="secondary">
          <RefreshSvg stroke="#344054" />
        </Button>
      </div>
      <div className="list-sidebar__list">
        <ListItem
          isActive={activeItem == 1}
          itemClickHandler={itemClickHandler}
        />
        <ListItem isActive={false} itemClickHandler={itemClickHandler} />
      </div>
      <div className="list-sidebar__footer">
        <Pagination
          currentPage={1}
          totalPages={10}
          onPageChange={() => {}}
          hasCount={true}
          isFullWidth={false}
        />
      </div> */}
    </div>
  );
};
