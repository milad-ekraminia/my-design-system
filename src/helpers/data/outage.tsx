import DateInput from "@/components/ui/date-input/date-input";
import { Input } from "@/components/ui/input/Input";
import SelectInput from "@/components/ui/input/select-input/select-input";

export const outageData = [
  {
    id: 1,
    outageNumber: "56525583",
    status: "Açık ",
    outageStartTime: "2024-10-22 14:00",
    estimatedOutageEndTime: "2024-10-22 18:00",
    province: "Şırnak",
    district: "Uludere",
    neighbourhood: "Aktepe",
    street: "Sumbül Sk",
    faultType: "Otomatik",
    installationNo: "5678901234",
  },
  {
    id: 2,
    outageNumber: "56525583",
    status: "Açık ",
    outageStartTime: "2024-10-22 14:00",
    estimatedOutageEndTime: "2024-10-22 18:00",
    province: "Şırnak",
    district: "Uludere",
    neighbourhood: "Aktepe",
    street: "Sumbül Sk",
    faultType: "Otomatik",
    installationNo: "5678901234",
  },
  {
    id: 3,
    outageNumber: "56525583",
    status: "Açık ",
    outageStartTime: "2024-10-22 14:00",
    estimatedOutageEndTime: "2024-10-22 18:00",
    province: "Şırnak",
    district: "Uludere",
    neighbourhood: "Aktepe",
    street: "Sumbül Sk",
    faultType: "Otomatik",
    installationNo: "5678901234",
  },
  {
    id: 4,
    outageNumber: "56525583",
    status: "Açık ",
    outageStartTime: "2024-10-22 14:00",
    estimatedOutageEndTime: "2024-10-22 18:00",
    province: "Şırnak",
    district: "Uludere",
    neighbourhood: "Aktepe",
    street: "Sumbül Sk",
    faultType: "Otomatik",
    installationNo: "5678901234",
  },
  {
    id: 5,
    outageNumber: "56525583",
    status: "Açık ",
    outageStartTime: "2024-10-22 14:00",
    estimatedOutageEndTime: "2024-10-22 18:00",
    province: "Şırnak",
    district: "Uludere",
    neighbourhood: "Aktepe",
    street: "Sumbül Sk",
    faultType: "Otomatik",
    installationNo: "5678901234",
  },
  {
    id: 6,
    outageNumber: "56525583",
    status: "Açık ",
    outageStartTime: "2024-10-22 14:00",
    estimatedOutageEndTime: "2024-10-22 18:00",
    province: "Şırnak",
    district: "Uludere",
    neighbourhood: "Aktepe",
    street: "Sumbül Sk",
    faultType: "Otomatik",
    installationNo: "5678901234",
  },
  {
    id: 7,
    outageNumber: "56525583",
    status: "Açık ",
    outageStartTime: "2024-10-22 14:00",
    estimatedOutageEndTime: "2024-10-22 18:00",
    province: "Şırnak",
    district: "Uludere",
    neighbourhood: "Aktepe",
    street: "Sumbül Sk",
    faultType: "Otomatik",
    installationNo: "5678901234",
  },
  {
    id: 8,
    outageNumber: "56525583",
    status: "Açık ",
    outageStartTime: "2024-10-22 14:00",
    estimatedOutageEndTime: "2024-10-22 18:00",
    province: "Şırnak",
    district: "Uludere",
    neighbourhood: "Aktepe",
    street: "Sumbül Sk",
    faultType: "Otomatik",
    installationNo: "5678901234",
  },
];
const outageNumberSelectOptions = [
  {
    displayName: "Eşittir",
    value: 1,
    id: 1,
  },
  {
    displayName: "Eşit Değildir",
    value: 2,
    id: 2,
  },
  {
    displayName: "Büyük veya Eşittir",
    value: 3,
    id: 3,
  },
  {
    displayName: "Daha Küçük",
    value: 4,
    id: 4,
  },
  {
    displayName: "Küçük veya Eşittir",
    value: 5,
    id: 5,
  },
  {
    displayName: "Boş",
    value: 6,
    id: 6,
  },
  {
    displayName: "Dolu",
    value: 7,
    id: 7,
  },
];
const statusSelectOptions = [
  {
    displayName: "Açık",
    value: 1,
    id: 1,
  },
  {
    displayName: "Kapalı",
    value: 2,
    id: 2,
  },
];
const outageStartTimeSelectOptions = [
  {
    displayName: "Eşittir",
    value: 1,
    id: 1,
  },
  {
    displayName: "Önce",
    value: 2,
    id: 2,
  },
  {
    displayName: "Sonra",
    value: 3,
    id: 3,
  },
];
const provinceSelectOptions = [
  {
    displayName: "Eşittir",
    value: 1,
    id: 1,
  },
  {
    displayName: "İçerir",
    value: 2,
    id: 2,
  },
  {
    displayName: "İçermez",
    value: 3,
    id: 3,
  },
  {
    displayName: "İle Başlar",
    value: 4,
    id: 4,
  },
  {
    displayName: "İle Başlamaz",
    value: 5,
    id: 5,
  },
  {
    displayName: "İle Biter",
    value: 6,
    id: 6,
  },
  {
    displayName: "İle Bitmez",
    value: 7,
    id: 7,
  },
  {
    displayName: "Boş",
    value: 8,
    id: 8,
  },
  {
    displayName: "Dolu",
    value: 9,
    id: 9,
  },
];
const faultTypeSelectOptions = [
  {
    displayName: "İçerir",
    value: 1,
    id: 1,
  },
  {
    displayName: "Elektrik Kesintisi",
    value: 2,
    id: 2,
  },
  {
    displayName: "Kablo Arızası",
    value: 3,
    id: 3,
  },
  {
    displayName: "Otomatik",
    value: 4,
    id: 4,
  },
];
export const outageColumns = [
  {
    header: "Kesinti Numarası",
    accessorKey: "outageNumber",
    flex: "unset",
    size: 150,
    sortType: "numeric", // Sort behavior
    filterComponent: (onFilterChange: (value: string | number) => void) => (
      <div className="table-header-filter-content">
        <SelectInput
          placeholder="Eşittir"
          options={outageNumberSelectOptions}
          setValue={(value: number) => onFilterChange(value)}
        />
        <div className="second-element"></div>
        <Input
          placeholder="Değeri Gir"
          onChange={(e) => onFilterChange(e.target.value)}
        />
      </div>
    ),
  },
  {
    header: "Durum Statü",
    accessorKey: "status",
    flex: "unset",
    size: 150,
    filterComponent: (onFilterChange: (value: string | number) => void) => (
      <div className="table-header-filter-content">
        <SelectInput
          placeholder="Eşittir"
          options={statusSelectOptions}
          setValue={(value: number) => onFilterChange(value)}
        />
        <div className="second-element"></div>
      </div>
    ),
  },
  {
    header: "Kesinti Başlangıç Zamanı",
    accessorKey: "outageStartTime",
    flex: "unset",
    size: 250,
    filterComponent: (onFilterChange: (value: string | number) => void) => (
      <div className="table-header-filter-content">
        <SelectInput
          placeholder="Eşittir"
          options={outageStartTimeSelectOptions}
          setValue={(value: number) => onFilterChange(value)}
        />
        <div className="second-element"></div>
        <DateInput onChange={(e) => onFilterChange(e.target.value)} />
      </div>
    ),
  },
  {
    header: "Tahmini Kesinti Bitiş Zamanı",
    accessorKey: "estimatedOutageEndTime",
    flex: "unset",
    size: 250,
    filterComponent: (onFilterChange: (value: string | number) => void) => (
      <div className="table-header-filter-content">
        <SelectInput
          placeholder="Eşittir"
          options={outageStartTimeSelectOptions}
          setValue={(value: number) => onFilterChange(value)}
        />
        <div className="second-element"></div>
        <DateInput onChange={(e) => onFilterChange(e.target.value)} />
      </div>
    ),
  },
  {
    header: "İl",
    accessorKey: "province",
    flex: "unset",
    filterComponent: (onFilterChange: (value: string | number) => void) => (
      <div className="table-header-filter-content">
        <SelectInput
          placeholder="Eşittir"
          options={provinceSelectOptions}
          setValue={(value: number) => onFilterChange(value)}
        />
        <div className="second-element"></div>
        <Input
          placeholder="Değeri Gir"
          onChange={(e) => onFilterChange(e.target.value)}
        />
      </div>
    ),
  },
  {
    header: "İlçe",
    accessorKey: "district",
    flex: "unset",
    filterComponent: (onFilterChange: (value: string | number) => void) => (
      <div className="table-header-filter-content">
        <SelectInput
          placeholder="Eşittir"
          options={provinceSelectOptions}
          setValue={(value: number) => onFilterChange(value)}
        />
        <div className="second-element"></div>
        <Input
          placeholder="Değeri Gir"
          onChange={(e) => onFilterChange(e.target.value)}
        />
      </div>
    ),
  },
  {
    header: "Mahalle",
    accessorKey: "neighbourhood",
    flex: "unset",
    filterComponent: (onFilterChange: (value: string | number) => void) => (
      <div className="table-header-filter-content">
        <SelectInput
          placeholder="Eşittir"
          options={provinceSelectOptions}
          setValue={(value: number) => onFilterChange(value)}
        />
        <div className="second-element"></div>
        <Input
          placeholder="Değeri Gir"
          onChange={(e) => onFilterChange(e.target.value)}
        />
      </div>
    ),
  },
  {
    header: "Sokak/Cadde",
    accessorKey: "street",
    flex: "unset",
    filterComponent: (onFilterChange: (value: string | number) => void) => (
      <div className="table-header-filter-content">
        <SelectInput
          placeholder="Eşittir"
          options={provinceSelectOptions}
          setValue={(value: number) => onFilterChange(value)}
        />
        <div className="second-element"></div>
        <Input
          placeholder="Değeri Gir"
          onChange={(e) => onFilterChange(e.target.value)}
        />
      </div>
    ),
  },
  {
    header: "Arıza Tipi",
    accessorKey: "faultType",
    flex: "unset",
    filterComponent: (onFilterChange: (value: string | number) => void) => (
      <div className="table-header-filter-content">
        <SelectInput
          placeholder="Eşittir"
          options={faultTypeSelectOptions}
          setValue={(value: number) => onFilterChange(value)}
        />
        <div className="second-element"></div>
      </div>
    ),
  },
  {
    header: "Tesisat No",
    accessorKey: "installationNo",
    filterComponent: (onFilterChange: (value: string | number) => void) => (
      <div className="table-header-filter-content">
        <SelectInput
          placeholder="Eşittir"
          options={provinceSelectOptions}
          setValue={(value: number) => onFilterChange(value)}
        />
        <div className="second-element"></div>
      </div>
    ),
  },
];


export const outageOperationColumns = [
  {
    header: "Kesinti Numarası",
    accessorKey: "outageNumber",
    flex: "unset",
    size: 150,
  },
  { header: "İl", accessorKey: "province", flex: "unset" },
  { header: "İlçe", accessorKey: "district", flex: "unset" },
  { header: "Mahalle", accessorKey: "neighbourhood", flex: "unset" },
  { header: "Sokak/Cadde", accessorKey: "street", flex: "unset" },
];
export const outageOperationData = [
  {
    id: 1,
    outageNumber: "56525583",
    province: "Şırnak",
    district: "Uludere",
    neighbourhood: "Aktepe",
    street: "Sumbül Sk",
  },
  {
    id: 2,
    outageNumber: "56525583",
    province: "Şırnak",
    district: "Uludere",
    neighbourhood: "Aktepe",
    street: "Sumbül Sk",
  },
  {
    id: 3,
    outageNumber: "56525583",
    province: "Şırnak",
    district: "Uludere",
    neighbourhood: "Aktepe",
    street: "Sumbül Sk",
  },
  {
    id: 4,
    outageNumber: "56525583",
    province: "Şırnak",
    district: "Uludere",
    neighbourhood: "Aktepe",
    street: "Sumbül Sk",
  },
  {
    id: 5,
    outageNumber: "56525583",
    province: "Şırnak",
    district: "Uludere",
    neighbourhood: "Aktepe",
    street: "Sumbül Sk",
  },
  {
    id: 6,
    outageNumber: "56525583",
    province: "Şırnak",
    district: "Uludere",
    neighbourhood: "Aktepe",
    street: "Sumbül Sk",
  },
  {
    id: 7,
    outageNumber: "56525583",
    province: "Şırnak",
    district: "Uludere",
    neighbourhood: "Aktepe",
    street: "Sumbül Sk",
  },
  {
    id: 8,
    outageNumber: "56525583",
    province: "Şırnak",
    district: "Uludere",
    neighbourhood: "Aktepe",
    street: "Sumbül Sk",
  },
];
