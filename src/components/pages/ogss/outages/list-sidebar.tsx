import { DownloadSvg } from "@/assets/icons/download-svg";
import { RefreshSvg } from "@/assets/icons/refresh-svg";
import { Button } from "@/components/ui/button/button";
import { Input } from "@/components/ui/input/Input";
import SelectInput from "@/components/ui/input/select-input/select-input";
import Tabs from "@/components/ui/tabs/tabs";
import { useState } from "react";
import { ListItem } from "./list-item";
import Pagination from "@/components/ui/Table/pagination/Pagination";
import { useOutageByFilter } from "@/hooks/ogss/outage/use-outage-by-filter";
import DateInput from "@/components/ui/input/date-input/date-input";

const tabs = [
  { id: 0, title: "Aktif Kesintiler", active: true, value: "active" },
  { id: 1, title: "Pasif Kesintiler", active: false, value: "passive" },
];
const selectOptions = [
  {
    displayName: "Kesinti Numarasıyla Ara",
    value: 1,
    id: 1,
  },
  {
    displayName: "Bildirim Numarasıyla Ara",
    value: 2,
    id: 2,
  },
  {
    displayName: "Omp Adıyla Ara",
    value: 3,
    id: 3,
  },
  {
    displayName: "Başlangıç Zamanıyla Ara",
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
  const [chosenValue, setChosenValue] = useState(selectOptions[0].value);
  const [inputValue, setInputValue] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const handleSelectChange = (value: string) => {
    const numericValue = Number(value);
    setChosenValue(numericValue);

    // Reset form state on change
    setInputValue("");
    setStartDate("");
    setEndDate("");
  };
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
  };

  const applyFilter = useOutageByFilter();
  const { data, isPending, isSuccess } = applyFilter;

  const handleSearch = () => {
    const filters = [];
    let sorting = "";
    if (chosenValue === 1) {
      filters.push({
        key: "Id",
        value: inputValue,
        filterType: "equals",
      });
      sorting = "Id DESC";
    } else if (chosenValue === 2) {
      filters.push({
        key: "notificationId",
        value: inputValue,
        filterType: "equals",
      });
      sorting = "Id";
    } else if (chosenValue === 3) {
      filters.push({ key: "ompName", value: inputValue, filterType: "equals" });
      sorting = "Id";
    } else if (chosenValue === 4) {
      filters.push({
        key: "StartDateTime",
        value: startDate,
        filterType: "greaterthanorequals",
      });
      filters.push({
        key: "EndDateTime",
        value: endDate,
        filterType: "lesserthanorequals",
      });
      sorting = "Id";
    }
    applyFilter.mutate({
      appliedFilters: filters,
      page: page,
      pageSize: pageSize,
      isActive: activeTab === "active",
      sorting,
    });
  };
  console.log("🚀 ~ handleSearch ~ sorting:", data);
   const handlePageChange = (newPage: number) => {
     setPage(newPage);
    
   };
  return (
    <div className="list-sidebar">
      <div className="tab-container">
        <Tabs tabs={tabs} activeTab={activeTab} onTabClick={setActiveTab} />
      </div>
      <div className="list-sidebar__filter-section">
        <SelectInput
          setValue={handleSelectChange}
          options={selectOptions}
          placeholder="Filtre Seçenekleri"
          selected={chosenValue}
        />
        {chosenValue == 4 ? (
          <>
            <DateInput
              dateFormat="YYYY/MM/DD"
              hasTime={false}
              onChange={(value) => setStartDate(value)}
              label="Başlangıç Tarihi Seçiniz"
              value={startDate}
            />
            <DateInput
              dateFormat="YYYY/MM/DD"
              hasTime={false}
              onChange={(value) => setEndDate(value)}
              label="Bitiş Tarihi Seçiniz"
              value={endDate}
            />
          </>
        ) : (
          <Input
            label={selectOptions[chosenValue - 1]?.displayName}
            placeholder={`${
              selectOptions[chosenValue - 1]?.displayName
            } giriniz`}
            onChange={handleInputChange}
            value={inputValue}
          />
        )}
        <Button variant="primary" onClick={handleSearch}>
          Ara
        </Button>
      </div>
      <div className="list-sidebar__actions">
        <Button variant="secondary">
          <DownloadSvg stroke="#344054" />
        </Button>
        <Button variant="secondary">
          <RefreshSvg stroke="#344054" />
        </Button>
      </div>
      <div className="list-sidebar__list">
        {isPending && <div>Loading...</div>}
        {isSuccess &&
          data?.data?.items?.map((item: any) => (
            <ListItem
              key={item.id}
              isActive={activeItem === item.id}
              itemClickHandler={itemClickHandler}
              data={item}
            />
          ))}
        {isSuccess && data?.data?.items?.length === 0 && (
          <div>sonuç bulunamadı</div>
        )}
      </div>
      <div className="list-sidebar__footer">
        <Pagination
          currentPage={data?.currentPage ?? 1}
          totalPages={data?.totalPages ?? 1}
          onPageChange={handlePageChange}
          hasCount={true}
          isFullWidth={false}
          setPageSize={setPageSize}
          pageSize={pageSize}
        />
      </div>
    </div>
  );
};
