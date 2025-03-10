import { BrokenCheckSvg } from "@/assets/icons/broken-check-svg";
import { PdfFileSvg } from "@/assets/icons/pdf-file-svg";
import { TrashSvg } from "@/assets/icons/trash-svg";
import DateInput from "@/components/ui/input/date-input/date-input";
import { Input } from "@/components/ui/input/Input";
import SelectInput from "@/components/ui/input/select-input/select-input";
import { getTodayDate } from "../get-today-date";
import { TextArea } from "@/components/ui/input/textarea/textarea";

const todayDate = getTodayDate();
export const outageData = [
  {
    id: 1,
    OutageId: 101,
    WfmId: 202,
    CrmStatus: "Open",
    StartDateTime: "2023-10-01T08:00:00",
    EndDateTime: "2023-10-01T12:00:00",
    OutageDurationSeconds: 14400,
    City: "Istanbul",
    District: "Kadikoy",
    Neighborhood: "Moda",
    Street: "Bağdat Caddesi",
    Description: "Planned maintenance outage",
    OutageStatusTypeId: 1,
    OutageComplaintTypeId: 2,
    PlannedReasonTypeId: 3,
    PlannedStartDateTime: "2023-10-01T07:30:00",
    PlannedEndDateTime: "2023-10-01T12:30:00",
    OutageTypeId: 4,
    CbsId: "CBS101",
    CreationDateTime: "2023-09-25T09:00:00",
    UpdateDateTime: "2023-09-30T10:00:00",
    AffectedCustomerCount: 150,
    SourceCode: "SC101",
    StationName: "Station A",
    GisName: "GIS-001",
    Step: "Step 1",
    Username: "userA",
    ReasonCode: "R001",
    CauseCode: "C001",
    OmpId: "OMP101",
  },
  {
    id: 2,
    OutageId: 102,
    WfmId: 203,
    CrmStatus: "Closed",
    StartDateTime: "2023-10-02T09:00:00",
    EndDateTime: "2023-10-02T11:00:00",
    OutageDurationSeconds: 7200,
    City: "Ankara",
    District: "Cankaya",
    Neighborhood: "Kizilay",
    Street: "Atatürk Bulvarı",
    Description: "Unexpected outage due to technical issues",
    OutageStatusTypeId: 2,
    OutageComplaintTypeId: 3,
    PlannedReasonTypeId: 4,
    PlannedStartDateTime: "2023-10-02T08:30:00",
    PlannedEndDateTime: "2023-10-02T11:30:00",
    OutageTypeId: 5,
    CbsId: "CBS102",
    CreationDateTime: "2023-09-26T10:00:00",
    UpdateDateTime: "2023-10-01T11:00:00",
    AffectedCustomerCount: 200,
    SourceCode: "SC102",
    StationName: "Station B",
    GisName: "GIS-002",
    Step: "Step 2",
    Username: "userB",
    ReasonCode: "R002",
    CauseCode: "C002",
    OmpId: "OMP102",
  },
  {
    id: 3,
    OutageId: 103,
    WfmId: 203,
    CrmStatus: "Closed",
    StartDateTime: "2023-10-02T09:00:00",
    EndDateTime: "2023-10-02T11:00:00",
    OutageDurationSeconds: 7200,
    City: "Ankara",
    District: "Cankaya",
    Neighborhood: "Kizilay",
    Street: "Atatürk Bulvarı",
    Description: "Unexpected outage due to technical issues",
    OutageStatusTypeId: 2,
    OutageComplaintTypeId: 3,
    PlannedReasonTypeId: 4,
    PlannedStartDateTime: "2023-10-02T08:30:00",
    PlannedEndDateTime: "2023-10-02T11:30:00",
    OutageTypeId: 5,
    CbsId: "CBS102",
    CreationDateTime: "2023-09-26T10:00:00",
    UpdateDateTime: "2023-10-01T11:00:00",
    AffectedCustomerCount: 200,
    SourceCode: "SC102",
    StationName: "Station B",
    GisName: "GIS-002",
    Step: "Step 2",
    Username: "userB",
    ReasonCode: "R002",
    CauseCode: "C002",
    OmpId: "OMP102",
  },
  {
    id: 4,
    OutageId: 104,
    WfmId: 203,
    CrmStatus: "Closed",
    StartDateTime: "2023-10-02T09:00:00",
    EndDateTime: "2023-10-02T11:00:00",
    OutageDurationSeconds: 7200,
    City: "Ankara",
    District: "Cankaya",
    Neighborhood: "Kizilay",
    Street: "Atatürk Bulvarı",
    Description: "Unexpected outage due to technical issues",
    OutageStatusTypeId: 2,
    OutageComplaintTypeId: 3,
    PlannedReasonTypeId: 4,
    PlannedStartDateTime: "2023-10-02T08:30:00",
    PlannedEndDateTime: "2023-10-02T11:30:00",
    OutageTypeId: 5,
    CbsId: "CBS102",
    CreationDateTime: "2023-09-26T10:00:00",
    UpdateDateTime: "2023-10-01T11:00:00",
    AffectedCustomerCount: 200,
    SourceCode: "SC102",
    StationName: "Station B",
    GisName: "GIS-002",
    Step: "Step 2",
    Username: "userB",
    ReasonCode: "R002",
    CauseCode: "C002",
    OmpId: "OMP102",
  },
  {
    id: 5,
    OutageId: 105,
    WfmId: 203,
    CrmStatus: "Closed",
    StartDateTime: "2023-10-02T09:00:00",
    EndDateTime: "2023-10-02T11:00:00",
    OutageDurationSeconds: 7200,
    City: "Ankara",
    District: "Cankaya",
    Neighborhood: "Kizilay",
    Street: "Atatürk Bulvarı",
    Description: "Unexpected outage due to technical issues",
    OutageStatusTypeId: 2,
    OutageComplaintTypeId: 3,
    PlannedReasonTypeId: 4,
    PlannedStartDateTime: "2023-10-02T08:30:00",
    PlannedEndDateTime: "2023-10-02T11:30:00",
    OutageTypeId: 5,
    CbsId: "CBS102",
    CreationDateTime: "2023-09-26T10:00:00",
    UpdateDateTime: "2023-10-01T11:00:00",
    AffectedCustomerCount: 200,
    SourceCode: "SC102",
    StationName: "Station B",
    GisName: "GIS-002",
    Step: "Step 2",
    Username: "userB",
    ReasonCode: "R002",
    CauseCode: "C002",
    OmpId: "OMP102",
  },
  {
    id: 6,
    OutageId: 106,
    WfmId: 203,
    CrmStatus: "Closed",
    StartDateTime: "2023-10-02T09:00:00",
    EndDateTime: "2023-10-02T11:00:00",
    OutageDurationSeconds: 7200,
    City: "Ankara",
    District: "Cankaya",
    Neighborhood: "Kizilay",
    Street: "Atatürk Bulvarı",
    Description: "Unexpected outage due to technical issues",
    OutageStatusTypeId: 2,
    OutageComplaintTypeId: 3,
    PlannedReasonTypeId: 4,
    PlannedStartDateTime: "2023-10-02T08:30:00",
    PlannedEndDateTime: "2023-10-02T11:30:00",
    OutageTypeId: 5,
    CbsId: "CBS102",
    CreationDateTime: "2023-09-26T10:00:00",
    UpdateDateTime: "2023-10-01T11:00:00",
    AffectedCustomerCount: 200,
    SourceCode: "SC102",
    StationName: "Station B",
    GisName: "GIS-002",
    Step: "Step 2",
    Username: "userB",
    ReasonCode: "R002",
    CauseCode: "C002",
    OmpId: "OMP102",
  },
  {
    id: 7,
    OutageId: 107,
    WfmId: 203,
    CrmStatus: "Closed",
    StartDateTime: "2023-10-02T09:00:00",
    EndDateTime: "2023-10-02T11:00:00",
    OutageDurationSeconds: 7200,
    City: "Ankara",
    District: "Cankaya",
    Neighborhood: "Kizilay",
    Street: "Atatürk Bulvarı",
    Description: "Unexpected outage due to technical issues",
    OutageStatusTypeId: 2,
    OutageComplaintTypeId: 3,
    PlannedReasonTypeId: 4,
    PlannedStartDateTime: "2023-10-02T08:30:00",
    PlannedEndDateTime: "2023-10-02T11:30:00",
    OutageTypeId: 5,
    CbsId: "CBS102",
    CreationDateTime: "2023-09-26T10:00:00",
    UpdateDateTime: "2023-10-01T11:00:00",
    AffectedCustomerCount: 200,
    SourceCode: "SC102",
    StationName: "Station B",
    GisName: "GIS-002",
    Step: "Step 2",
    Username: "userB",
    ReasonCode: "R002",
    CauseCode: "C002",
    OmpId: "OMP102",
  },
  {
    id: 8,
    OutageId: 108,
    WfmId: 203,
    CrmStatus: "Closed",
    StartDateTime: "2023-10-02T09:00:00",
    EndDateTime: "2023-10-02T11:00:00",
    OutageDurationSeconds: 7200,
    City: "Ankara",
    District: "Cankaya",
    Neighborhood: "Kizilay",
    Street: "Atatürk Bulvarı",
    Description: "Unexpected outage due to technical issues",
    OutageStatusTypeId: 2,
    OutageComplaintTypeId: 3,
    PlannedReasonTypeId: 4,
    PlannedStartDateTime: "2023-10-02T08:30:00",
    PlannedEndDateTime: "2023-10-02T11:30:00",
    OutageTypeId: 5,
    CbsId: "CBS102",
    CreationDateTime: "2023-09-26T10:00:00",
    UpdateDateTime: "2023-10-01T11:00:00",
    AffectedCustomerCount: 200,
    SourceCode: "SC102",
    StationName: "Station B",
    GisName: "GIS-002",
    Step: "Step 2",
    Username: "userB",
    ReasonCode: "R002",
    CauseCode: "C002",
    OmpId: "OMP102",
  },
  {
    id: 9,
    OutageId: 109,
    WfmId: 203,
    CrmStatus: "Closed",
    StartDateTime: "2023-10-02T09:00:00",
    EndDateTime: "2023-10-02T11:00:00",
    OutageDurationSeconds: 7200,
    City: "Ankara",
    District: "Cankaya",
    Neighborhood: "Kizilay",
    Street: "Atatürk Bulvarı",
    Description: "Unexpected outage due to technical issues",
    OutageStatusTypeId: 2,
    OutageComplaintTypeId: 3,
    PlannedReasonTypeId: 4,
    PlannedStartDateTime: "2023-10-02T08:30:00",
    PlannedEndDateTime: "2023-10-02T11:30:00",
    OutageTypeId: 5,
    CbsId: "CBS102",
    CreationDateTime: "2023-09-26T10:00:00",
    UpdateDateTime: "2023-10-01T11:00:00",
    AffectedCustomerCount: 200,
    SourceCode: "SC102",
    StationName: "Station B",
    GisName: "GIS-002",
    Step: "Step 2",
    Username: "userB",
    ReasonCode: "R002",
    CauseCode: "C002",
    OmpId: "OMP102",
  },
  {
    id: 10,
    OutageId: 110,
    WfmId: 203,
    CrmStatus: "Closed",
    StartDateTime: "2023-10-02T09:00:00",
    EndDateTime: "2023-10-02T11:00:00",
    OutageDurationSeconds: 7200,
    City: "Ankara",
    District: "Cankaya",
    Neighborhood: "Kizilay",
    Street: "Atatürk Bulvarı",
    Description: "Unexpected outage due to technical issues",
    OutageStatusTypeId: 2,
    OutageComplaintTypeId: 3,
    PlannedReasonTypeId: 4,
    PlannedStartDateTime: "2023-10-02T08:30:00",
    PlannedEndDateTime: "2023-10-02T11:30:00",
    OutageTypeId: 5,
    CbsId: "CBS102",
    CreationDateTime: "2023-09-26T10:00:00",
    UpdateDateTime: "2023-10-01T11:00:00",
    AffectedCustomerCount: 200,
    SourceCode: "SC102",
    StationName: "Station B",
    GisName: "GIS-002",
    Step: "Step 2",
    Username: "userB",
    ReasonCode: "R002",
    CauseCode: "C002",
    OmpId: "OMP102",
  },
];
const crmStatusSelectOptions = [
  {
    displayName: "",
    value: 1,
    id: 1,
  },
];
const citySelectOptions = [
  {
    displayName: "",
    value: 1,
    id: 1,
  },
];
const districtSelectOptions = [
  {
    displayName: "",
    value: 1,
    id: 1,
  },
];
const outageStatusTypeIdSelectOptions = [
  {
    displayName: "",
    value: 1,
    id: 1,
  },
];
const outageComplaintTypeIdSelectOptions = [
  {
    displayName: "",
    value: 1,
    id: 1,
  },
];
const plannedReasonTypeIdSelectOptions = [
  {
    displayName: "",
    value: 1,
    id: 1,
  },
];
const sourceCodeSelectOptions = [
  {
    displayName: "",
    value: 1,
    id: 1,
  },
];
const outageTypeIdSelectOptions = [
  {
    displayName: "",
    value: 1,
    id: 1,
  },
];
const stationNameSelectOptions = [
  {
    displayName: "",
    value: 1,
    id: 1,
  },
];
const reasonCodeSelectOptions = [
  {
    displayName: "",
    value: 1,
    id: 1,
  },
];
const causeCodeSelectOptions = [
  {
    displayName: "",
    value: 1,
    id: 1,
  },
];

export const outageColumns = [
  {
    header: "Kesinti ID",
    accessorKey: "OutageId", // (Input)
    flex: "unset",
    size: 200,
    sortType: "numeric",
    filterComponent: (onFilterChange: (value: string | number) => void) => (
      <div className="table-header-filter-content">
        <Input
          placeholder="Değeri Gir"
          onChange={(e) => onFilterChange(e.target.value)}
        />
      </div>
    ),
  },
  {
    header: "Wfm Dış ID",
    accessorKey: "WfmId", // (Input)
    flex: "unset",
    size: 200,
    filterComponent: (onFilterChange: (value: string | number) => void) => (
      <div className="table-header-filter-content">
        <Input
          placeholder="Değeri Gir"
          onChange={(e) => onFilterChange(e.target.value)}
        />
      </div>
    ),
  },
  {
    header: "CRM Durumu",
    accessorKey: "CrmStatus", // (Dropdown)
    flex: "unset",
    size: 150,
    filterComponent: (onFilterChange: (value: string | number) => void) => (
      <div className="table-header-filter-content">
        <SelectInput
          placeholder="Eşittir"
          options={crmStatusSelectOptions}
          setValue={(value: number) => onFilterChange(value)}
        />
        <div className="second-element"></div>
      </div>
    ),
  },
  {
    header: "Başlangıç Tarihi",
    accessorKey: "StartDateTime", // (Datepicker)
    flex: "unset",
    size: 250,
    filterComponent: (onFilterChange: (value: string | number) => void) => (
      <div className="table-header-filter-content">
        <DateInput
          value={todayDate}
          onChange={(e) => onFilterChange(e.target.value)}
        />
      </div>
    ),
  },
  {
    header: "Bitiş Tarihi",
    accessorKey: "EndDateTime", // (Datepicker)
    flex: "unset",
    size: 250,
    filterComponent: (onFilterChange: (value: string | number) => void) => (
      <div className="table-header-filter-content">
        <DateInput
          value={todayDate}
          onChange={(e) => onFilterChange(e.target.value)}
        />
      </div>
    ),
  },
  {
    header: "Kesinti Süresi (S)",
    accessorKey: "OutageDurationSeconds", // (Input)
    flex: "unset",
    size: 150,
    sortType: "numeric",
    filterComponent: (onFilterChange: (value: string | number) => void) => (
      <div className="table-header-filter-content">
        <Input
          placeholder="Değeri Gir"
          onChange={(e) => onFilterChange(e.target.value)}
        />
      </div>
    ),
  },
  {
    header: "Şehir",
    accessorKey: "City", // (Dropdown)
    flex: "unset",
    size: 150,
    filterComponent: (onFilterChange: (value: string | number) => void) => (
      <div className="table-header-filter-content">
        <SelectInput
          placeholder="Eşittir"
          options={citySelectOptions}
          setValue={(value: number) => onFilterChange(value)}
        />
        <div className="second-element"></div>
      </div>
    ),
  },
  {
    header: "İlçe",
    accessorKey: "District", // (Dropdown)
    flex: "unset",
    size: 150,
    filterComponent: (onFilterChange: (value: string | number) => void) => (
      <div className="table-header-filter-content">
        <SelectInput
          placeholder="Eşittir"
          options={districtSelectOptions}
          setValue={(value: number) => onFilterChange(value)}
        />
        <div className="second-element"></div>
      </div>
    ),
  },
  {
    header: "Mahalle/Semt",
    accessorKey: "Neighborhood", // (Input)
    flex: "unset",
    size: 150,
    filterComponent: (onFilterChange: (value: string | number) => void) => (
      <div className="table-header-filter-content">
        <Input
          placeholder="Değeri Gir"
          onChange={(e) => onFilterChange(e.target.value)}
        />
      </div>
    ),
  },
  {
    header: "Cadde/Sokak",
    accessorKey: "Street", // (Input)
    flex: "unset",
    size: 150,
    filterComponent: (onFilterChange: (value: string | number) => void) => (
      <div className="table-header-filter-content">
        <Input
          placeholder="Değeri Gir"
          onChange={(e) => onFilterChange(e.target.value)}
        />
      </div>
    ),
  },
  {
    header: "Açıklama",
    accessorKey: "Description", // (Textarea)
    flex: "unset",
    size: 550,
    filterComponent: (onFilterChange: (value: string | number) => void) => (
      <div className="table-header-filter-content">
        <TextArea
          placeholder="Değeri Gir"
          onChange={(e) => onFilterChange(e.target.value)}
        />
      </div>
    ),
  },
  {
    header: "Durum Kodu",
    accessorKey: "OutageStatusTypeId", // (Dropdown)
    flex: "unset",
    size: 150,
    filterComponent: (onFilterChange: (value: string | number) => void) => (
      <div className="table-header-filter-content">
        <SelectInput
          placeholder="Eşittir"
          options={outageStatusTypeIdSelectOptions}
          setValue={(value: number) => onFilterChange(value)}
        />
        <div className="second-element"></div>
      </div>
    ),
  },
  {
    header: "Kesinti Şikayet Kodu",
    accessorKey: "OutageComplaintTypeId", // (Dropdown)
    flex: "unset",
    size: 200,
    filterComponent: (onFilterChange: (value: string | number) => void) => (
      <div className="table-header-filter-content">
        <SelectInput
          placeholder="Eşittir"
          options={outageComplaintTypeIdSelectOptions}
          setValue={(value: number) => onFilterChange(value)}
        />
        <div className="second-element"></div>
      </div>
    ),
  },
  {
    header: "Planlı Kesinti Neden Kodu",
    accessorKey: "PlannedReasonTypeId", // (Dropdown)
    flex: "unset",
    size: 250,
    filterComponent: (onFilterChange: (value: string | number) => void) => (
      <div className="table-header-filter-content">
        <SelectInput
          placeholder="Eşittir"
          options={plannedReasonTypeIdSelectOptions}
          setValue={(value: number) => onFilterChange(value)}
        />
        <div className="second-element"></div>
      </div>
    ),
  },
  {
    header: "Planlanan Başlangıç",
    accessorKey: "PlannedStartDateTime", // (Datepicker)
    flex: "unset",
    size: 250,
    filterComponent: (onFilterChange: (value: string | number) => void) => (
      <div className="table-header-filter-content">
        <DateInput
          value={todayDate}
          onChange={(e) => onFilterChange(e.target.value)}
        />
      </div>
    ),
  },
  {
    header: "Planlanan Bitiş",
    accessorKey: "PlannedEndDateTime", // (Datepicker)
    flex: "unset",
    size: 250,
    filterComponent: (onFilterChange: (value: string | number) => void) => (
      <div className="table-header-filter-content">
        <DateInput
          value={todayDate}
          onChange={(e) => onFilterChange(e.target.value)}
        />
      </div>
    ),
  },
  {
    header: "Kesinti Tipi",
    accessorKey: "OutageTypeId", // (Dropdown)
    flex: "unset",
    size: 150,
    filterComponent: (onFilterChange: (value: string | number) => void) => (
      <div className="table-header-filter-content">
        <SelectInput
          placeholder="Eşittir"
          options={outageTypeIdSelectOptions}
          setValue={(value: number) => onFilterChange(value)}
        />
        <div className="second-element"></div>
      </div>
    ),
  },
  {
    header: "CBS ID",
    accessorKey: "CbsId", // (Input)
    flex: "unset",
    size: 200,
    filterComponent: (onFilterChange: (value: string | number) => void) => (
      <div className="table-header-filter-content">
        <Input
          placeholder="Değeri Gir"
          onChange={(e) => onFilterChange(e.target.value)}
        />
      </div>
    ),
  },
  {
    header: "Oluşturulma Tarihi",
    accessorKey: "CreationDateTime", // (Datepicker)
    flex: "unset",
    size: 250,
    filterComponent: (onFilterChange: (value: string | number) => void) => (
      <div className="table-header-filter-content">
        <DateInput
          value={todayDate}
          onChange={(e) => onFilterChange(e.target.value)}
        />
      </div>
    ),
  },
  {
    header: "Güncelleme Tarihi",
    accessorKey: "UpdateDateTime", // (Datepicker)
    flex: "unset",
    size: 250,
    filterComponent: (onFilterChange: (value: string | number) => void) => (
      <div className="table-header-filter-content">
        <DateInput
          value={todayDate}
          onChange={(e) => onFilterChange(e.target.value)}
        />
      </div>
    ),
  },
  {
    header: "Etkilenen Müşteri Sayısı",
    accessorKey: "AffectedCustomerCount", // (Input)
    flex: "unset",
    size: 200,
    sortType: "numeric",
    filterComponent: (onFilterChange: (value: string | number) => void) => (
      <div className="table-header-filter-content">
        <Input
          placeholder="Değeri Gir"
          onChange={(e) => onFilterChange(e.target.value)}
        />
      </div>
    ),
  },
  {
    header: "Kaynak Kodu",
    accessorKey: "SourceCode", // (Dropdown)
    flex: "unset",
    size: 150,
    filterComponent: (onFilterChange: (value: string | number) => void) => (
      <div className="table-header-filter-content">
        <SelectInput
          placeholder="Eşittir"
          options={sourceCodeSelectOptions}
          setValue={(value: number) => onFilterChange(value)}
        />
        <div className="second-element"></div>
      </div>
    ),
  },
  {
    header: "İstasyon İsmi",
    accessorKey: "StationName", // (Dropdown)
    flex: "unset",
    size: 150,
    filterComponent: (onFilterChange: (value: string | number) => void) => (
      <div className="table-header-filter-content">
        <SelectInput
          placeholder="Eşittir"
          options={stationNameSelectOptions}
          setValue={(value: number) => onFilterChange(value)}
        />
        <div className="second-element"></div>
      </div>
    ),
  },
  {
    header: "Kesinti Şebeke Unsuru GIS Adı",
    accessorKey: "GisName", // (Input)
    flex: "unset",
    size: 250,
    filterComponent: (onFilterChange: (value: string | number) => void) => (
      <div className="table-header-filter-content">
        <Input
          placeholder="Değeri Gir"
          onChange={(e) => onFilterChange(e.target.value)}
        />
      </div>
    ),
  },
  {
    header: "Kademe",
    accessorKey: "Step", // (Input)
    flex: "unset",
    size: 150,
    filterComponent: (onFilterChange: (value: string | number) => void) => (
      <div className="table-header-filter-content">
        <Input
          placeholder="Değeri Gir"
          onChange={(e) => onFilterChange(e.target.value)}
        />
      </div>
    ),
  },
  {
    header: "Kullanıcı Adı",
    accessorKey: "Username", // (Input)
    flex: "unset",
    size: 150,
    filterComponent: (onFilterChange: (value: string | number) => void) => (
      <div className="table-header-filter-content">
        <Input
          placeholder="Değeri Gir"
          onChange={(e) => onFilterChange(e.target.value)}
        />
      </div>
    ),
  },
  {
    header: "Neden Kodu",
    accessorKey: "ReasonCode", // (Dropdown)
    flex: "unset",
    size: 150,
    filterComponent: (onFilterChange: (value: string | number) => void) => (
      <div className="table-header-filter-content">
        <SelectInput
          placeholder="Eşittir"
          options={reasonCodeSelectOptions}
          setValue={(value: number) => onFilterChange(value)}
        />
        <div className="second-element"></div>
      </div>
    ),
  },
  {
    header: "Sebep Kodu",
    accessorKey: "CauseCode", // (Dropdown)
    flex: "unset",
    size: 150,
    filterComponent: (onFilterChange: (value: string | number) => void) => (
      <div className="table-header-filter-content">
        <SelectInput
          placeholder="Eşittir"
          options={causeCodeSelectOptions}
          setValue={(value: number) => onFilterChange(value)}
        />
        <div className="second-element"></div>
      </div>
    ),
  },
  {
    header: "OMP ID",
    accessorKey: "OmpId", // (Input)
    flex: "unset",
    size: 200,
    filterComponent: (onFilterChange: (value: string | number) => void) => (
      <div className="table-header-filter-content">
        <Input
          placeholder="Değeri Gir"
          onChange={(e) => onFilterChange(e.target.value)}
        />
      </div>
    ),
  },
];
// export const outageData = [
//   {
//     id: 1,
//     outageNumber: "56525583",
//     status: "Açık ",
//     outageStartTime: "2024-10-22 14:00",
//     estimatedOutageEndTime: "2024-10-22 18:00",
//     province: "Şırnak",
//     district: "Uludere",
//     neighbourhood: "Aktepe",
//     street: "Sumbül Sk",
//     faultType: "Otomatik",
//     installationNo: "5678901234",
//   },
//   {
//     id: 2,
//     outageNumber: "56525583",
//     status: "Açık ",
//     outageStartTime: "2024-10-22 14:00",
//     estimatedOutageEndTime: "2024-10-22 18:00",
//     province: "Şırnak",
//     district: "Uludere",
//     neighbourhood: "Aktepe",
//     street: "Sumbül Sk",
//     faultType: "Otomatik",
//     installationNo: "5678901234",
//   },
//   {
//     id: 3,
//     outageNumber: "56525583",
//     status: "Açık ",
//     outageStartTime: "2024-10-22 14:00",
//     estimatedOutageEndTime: "2024-10-22 18:00",
//     province: "Şırnak",
//     district: "Uludere",
//     neighbourhood: "Aktepe",
//     street: "Sumbül Sk",
//     faultType: "Otomatik",
//     installationNo: "5678901234",
//   },
//   {
//     id: 4,
//     outageNumber: "56525583",
//     status: "Açık ",
//     outageStartTime: "2024-10-22 14:00",
//     estimatedOutageEndTime: "2024-10-22 18:00",
//     province: "Şırnak",
//     district: "Uludere",
//     neighbourhood: "Aktepe",
//     street: "Sumbül Sk",
//     faultType: "Otomatik",
//     installationNo: "5678901234",
//   },
//   {
//     id: 5,
//     outageNumber: "56525583",
//     status: "Açık ",
//     outageStartTime: "2024-10-22 14:00",
//     estimatedOutageEndTime: "2024-10-22 18:00",
//     province: "Şırnak",
//     district: "Uludere",
//     neighbourhood: "Aktepe",
//     street: "Sumbül Sk",
//     faultType: "Otomatik",
//     installationNo: "5678901234",
//   },
//   {
//     id: 6,
//     outageNumber: "56525583",
//     status: "Açık ",
//     outageStartTime: "2024-10-22 14:00",
//     estimatedOutageEndTime: "2024-10-22 18:00",
//     province: "Şırnak",
//     district: "Uludere",
//     neighbourhood: "Aktepe",
//     street: "Sumbül Sk",
//     faultType: "Otomatik",
//     installationNo: "5678901234",
//   },
//   {
//     id: 7,
//     outageNumber: "56525583",
//     status: "Açık ",
//     outageStartTime: "2024-10-22 14:00",
//     estimatedOutageEndTime: "2024-10-22 18:00",
//     province: "Şırnak",
//     district: "Uludere",
//     neighbourhood: "Aktepe",
//     street: "Sumbül Sk",
//     faultType: "Otomatik",
//     installationNo: "5678901234",
//   },
//   {
//     id: 8,
//     outageNumber: "56525583",
//     status: "Açık ",
//     outageStartTime: "2024-10-22 14:00",
//     estimatedOutageEndTime: "2024-10-22 18:00",
//     province: "Şırnak",
//     district: "Uludere",
//     neighbourhood: "Aktepe",
//     street: "Sumbül Sk",
//     faultType: "Otomatik",
//     installationNo: "5678901234",
//   },
// ];

// const outageNumberSelectOptions = [
//   {
//     displayName: "Eşittir",
//     value: 1,
//     id: 1,
//   },
//   {
//     displayName: "Eşit Değildir",
//     value: 2,
//     id: 2,
//   },
//   {
//     displayName: "Büyük veya Eşittir",
//     value: 3,
//     id: 3,
//   },
//   {
//     displayName: "Daha Küçük",
//     value: 4,
//     id: 4,
//   },
//   {
//     displayName: "Küçük veya Eşittir",
//     value: 5,
//     id: 5,
//   },
//   {
//     displayName: "Boş",
//     value: 6,
//     id: 6,
//   },
//   {
//     displayName: "Dolu",
//     value: 7,
//     id: 7,
//   },
// ];
// const statusSelectOptions = [
//   {
//     displayName: "Açık",
//     value: 1,
//     id: 1,
//   },
//   {
//     displayName: "Kapalı",
//     value: 2,
//     id: 2,
//   },
// ];
// const outageStartTimeSelectOptions = [
//   {
//     displayName: "Eşittir",
//     value: 1,
//     id: 1,
//   },
//   {
//     displayName: "Önce",
//     value: 2,
//     id: 2,
//   },
//   {
//     displayName: "Sonra",
//     value: 3,
//     id: 3,
//   },
// ];
// const provinceSelectOptions = [
//   {
//     displayName: "Eşittir",
//     value: 1,
//     id: 1,
//   },
//   {
//     displayName: "İçerir",
//     value: 2,
//     id: 2,
//   },
//   {
//     displayName: "İçermez",
//     value: 3,
//     id: 3,
//   },
//   {
//     displayName: "İle Başlar",
//     value: 4,
//     id: 4,
//   },
//   {
//     displayName: "İle Başlamaz",
//     value: 5,
//     id: 5,
//   },
//   {
//     displayName: "İle Biter",
//     value: 6,
//     id: 6,
//   },
//   {
//     displayName: "İle Bitmez",
//     value: 7,
//     id: 7,
//   },
//   {
//     displayName: "Boş",
//     value: 8,
//     id: 8,
//   },
//   {
//     displayName: "Dolu",
//     value: 9,
//     id: 9,
//   },
// ];
// const faultTypeSelectOptions = [
//   {
//     displayName: "İçerir",
//     value: 1,
//     id: 1,
//   },
//   {
//     displayName: "Elektrik Kesintisi",
//     value: 2,
//     id: 2,
//   },
//   {
//     displayName: "Kablo Arızası",
//     value: 3,
//     id: 3,
//   },
//   {
//     displayName: "Otomatik",
//     value: 4,
//     id: 4,
//   },
// ];

// export const outageColumns = [
//   {
//     header: "Kesinti ID",
//     accessorKey: "OutageId", // updated from "kesintiId"
//     flex: "unset",
//     size: 200,
//     sortType: "numeric",
//     filterComponent: (onFilterChange: (value: string | number) => void) => (
//       <div className="table-header-filter-content">
//         <SelectInput
//           placeholder="Eşittir"
//           options={kesintiIdSelectOptions}
//           setValue={(value: number) => onFilterChange(value)}
//         />
//         <div className="second-element"></div>
//         <Input
//           placeholder="Değeri Gir"
//           onChange={(e) => onFilterChange(e.target.value)}
//         />
//       </div>
//     ),
//   },
//   {
//     header: "Wfm Dış ID",
//     accessorKey: "WfmId", // updated from "wfmDisId"
//     flex: "unset",
//     size: 200,
//     filterComponent: (onFilterChange: (value: string | number) => void) => (
//       <div className="table-header-filter-content">
//         <SelectInput
//           placeholder="Eşittir"
//           options={wfmDisIdSelectOptions}
//           setValue={(value: number) => onFilterChange(value)}
//         />
//         <div className="second-element"></div>
//         <Input
//           placeholder="Değeri Gir"
//           onChange={(e) => onFilterChange(e.target.value)}
//         />
//       </div>
//     ),
//   },
//   {
//     header: "CRM Durumu",
//     accessorKey: "CrmStatus", // updated from "crmDurumu"
//     flex: "unset",
//     size: 150,
//     filterComponent: (onFilterChange: (value: string | number) => void) => (
//       <div className="table-header-filter-content">
//         <SelectInput
//           placeholder="Eşittir"
//           options={crmDurumuSelectOptions}
//           setValue={(value: number) => onFilterChange(value)}
//         />
//         <div className="second-element"></div>
//       </div>
//     ),
//   },
//   {
//     header: "Başlangıç Tarihi",
//     accessorKey: "StartDateTime", // updated from "baslangicTarihi"
//     flex: "unset",
//     size: 250,
//     filterComponent: (onFilterChange: (value: string | number) => void) => (
//       <div className="table-header-filter-content">
//         <SelectInput
//           placeholder="Eşittir"
//           options={baslangicTarihiSelectOptions}
//           setValue={(value: number) => onFilterChange(value)}
//         />
//         <div className="second-element"></div>
//         <DateInput
//           value={todayDate}
//           onChange={(e) => onFilterChange(e.target.value)}
//         />
//       </div>
//     ),
//   },
//   {
//     header: "Bitiş Tarihi",
//     accessorKey: "EndDateTime", // updated from "bitisTarihi"
//     flex: "unset",
//     size: 250,
//     filterComponent: (onFilterChange: (value: string | number) => void) => (
//       <div className="table-header-filter-content">
//         <SelectInput
//           placeholder="Eşittir"
//           options={bitisTarihiSelectOptions}
//           setValue={(value: number) => onFilterChange(value)}
//         />
//         <div className="second-element"></div>
//         <DateInput
//           value={todayDate}
//           onChange={(e) => onFilterChange(e.target.value)}
//         />
//       </div>
//     ),
//   },
//   {
//     header: "Kesinti Süresi (S)",
//     accessorKey: "OutageDurationSeconds", // updated from "kesintiSuresi"
//     flex: "unset",
//     size: 150,
//     sortType: "numeric",
//     filterComponent: (onFilterChange: (value: string | number) => void) => (
//       <div className="table-header-filter-content">
//         <SelectInput
//           placeholder="Eşittir"
//           options={kesintiSuresiSelectOptions}
//           setValue={(value: number) => onFilterChange(value)}
//         />
//         <div className="second-element"></div>
//         <Input
//           placeholder="Değeri Gir"
//           onChange={(e) => onFilterChange(e.target.value)}
//         />
//       </div>
//     ),
//   },
//   {
//     header: "Şehir",
//     accessorKey: "City", // updated from "sehir"
//     flex: "unset",
//     size: 150,
//     filterComponent: (onFilterChange: (value: string | number) => void) => (
//       <div className="table-header-filter-content">
//         <SelectInput
//           placeholder="Eşittir"
//           options={sehirSelectOptions}
//           setValue={(value: number) => onFilterChange(value)}
//         />
//         <div className="second-element"></div>
//         <Input
//           placeholder="Değeri Gir"
//           onChange={(e) => onFilterChange(e.target.value)}
//         />
//       </div>
//     ),
//   },
//   {
//     header: "İlçe",
//     accessorKey: "District", // updated from "ilce"
//     flex: "unset",
//     size: 150,
//     filterComponent: (onFilterChange: (value: string | number) => void) => (
//       <div className="table-header-filter-content">
//         <SelectInput
//           placeholder="Eşittir"
//           options={ilceSelectOptions}
//           setValue={(value: number) => onFilterChange(value)}
//         />
//         <div className="second-element"></div>
//         <Input
//           placeholder="Değeri Gir"
//           onChange={(e) => onFilterChange(e.target.value)}
//         />
//       </div>
//     ),
//   },
//   {
//     header: "Mahalle/Semt",
//     accessorKey: "Neighborhood", // updated from "mahalleSemt"
//     flex: "unset",
//     size: 150,
//     filterComponent: (onFilterChange: (value: string | number) => void) => (
//       <div className="table-header-filter-content">
//         <SelectInput
//           placeholder="Eşittir"
//           options={mahalleSemtSelectOptions}
//           setValue={(value: number) => onFilterChange(value)}
//         />
//         <div className="second-element"></div>
//         <Input
//           placeholder="Değeri Gir"
//           onChange={(e) => onFilterChange(e.target.value)}
//         />
//       </div>
//     ),
//   },
//   {
//     header: "Cadde/Sokak",
//     accessorKey: "Street", // updated from "caddeSokak"
//     flex: "unset",
//     size: 150,
//     filterComponent: (onFilterChange: (value: string | number) => void) => (
//       <div className="table-header-filter-content">
//         <SelectInput
//           placeholder="Eşittir"
//           options={caddeSokakSelectOptions}
//           setValue={(value: number) => onFilterChange(value)}
//         />
//         <div className="second-element"></div>
//         <Input
//           placeholder="Değeri Gir"
//           onChange={(e) => onFilterChange(e.target.value)}
//         />
//       </div>
//     ),
//   },
//   {
//     header: "Açıklama",
//     accessorKey: "Description", // updated from "aciklama"
//     flex: "unset",
//     filterComponent: (onFilterChange: (value: string | number) => void) => (
//       <div className="table-header-filter-content">
//         <Input
//           placeholder="Değeri Gir"
//           onChange={(e) => onFilterChange(e.target.value)}
//         />
//       </div>
//     ),
//   },
//   {
//     header: "Durum Kodu",
//     accessorKey: "OutageStatusTypeId", // updated from "durumKodu"
//     flex: "unset",
//     size: 150,
//     filterComponent: (onFilterChange: (value: string | number) => void) => (
//       <div className="table-header-filter-content">
//         <SelectInput
//           placeholder="Eşittir"
//           options={durumKoduSelectOptions}
//           setValue={(value: number) => onFilterChange(value)}
//         />
//         <div className="second-element"></div>
//       </div>
//     ),
//   },
//   {
//     header: "Kesinti Şikayet Kodu",
//     accessorKey: "OutageComplaintTypeId", // updated from "kesintiSikayetKodu"
//     flex: "unset",
//     size: 150,
//     filterComponent: (onFilterChange: (value: string | number) => void) => (
//       <div className="table-header-filter-content">
//         <SelectInput
//           placeholder="Eşittir"
//           options={kesintiSikayetKoduSelectOptions}
//           setValue={(value: number) => onFilterChange(value)}
//         />
//         <div className="second-element"></div>
//       </div>
//     ),
//   },
//   {
//     header: "Planlı Kesinti Neden Kodu",
//     accessorKey: "PlannedReasonTypeId", // updated from "planliKesintiNedenKodu"
//     flex: "unset",
//     size: 150,
//     filterComponent: (onFilterChange: (value: string | number) => void) => (
//       <div className="table-header-filter-content">
//         <SelectInput
//           placeholder="Eşittir"
//           options={planliKesintiNedenKoduSelectOptions}
//           setValue={(value: number) => onFilterChange(value)}
//         />
//         <div className="second-element"></div>
//       </div>
//     ),
//   },
//   {
//     header: "Planlanan Başlangıç",
//     accessorKey: "PlannedStartDateTime", // updated from "planlananBaslangic"
//     flex: "unset",
//     size: 250,
//     filterComponent: (onFilterChange: (value: string | number) => void) => (
//       <div className="table-header-filter-content">
//         <SelectInput
//           placeholder="Eşittir"
//           options={planlananBaslangicSelectOptions}
//           setValue={(value: number) => onFilterChange(value)}
//         />
//         <div className="second-element"></div>
//         <DateInput
//           value={todayDate}
//           onChange={(e) => onFilterChange(e.target.value)}
//         />
//       </div>
//     ),
//   },
//   {
//     header: "Planlanan Bitiş",
//     accessorKey: "PlannedEndDateTime", // updated from "planlananBitis"
//     flex: "unset",
//     size: 250,
//     filterComponent: (onFilterChange: (value: string | number) => void) => (
//       <div className="table-header-filter-content">
//         <SelectInput
//           placeholder="Eşittir"
//           options={planlananBitisSelectOptions}
//           setValue={(value: number) => onFilterChange(value)}
//         />
//         <div className="second-element"></div>
//         <DateInput
//           value={todayDate}
//           onChange={(e) => onFilterChange(e.target.value)}
//         />
//       </div>
//     ),
//   },
//   {
//     header: "Kesinti Tipi",
//     accessorKey: "OutageTypeId", // updated from "kesintiTipi"
//     flex: "unset",
//     size: 150,
//     filterComponent: (onFilterChange: (value: string | number) => void) => (
//       <div className="table-header-filter-content">
//         <SelectInput
//           placeholder="Eşittir"
//           options={kesintiTipiSelectOptions}
//           setValue={(value: number) => onFilterChange(value)}
//         />
//         <div className="second-element"></div>
//       </div>
//     ),
//   },
//   {
//     header: "CBS ID",
//     accessorKey: "CbsId", // updated from "cbsId"
//     flex: "unset",
//     size: 200,
//     filterComponent: (onFilterChange: (value: string | number) => void) => (
//       <div className="table-header-filter-content">
//         <Input
//           placeholder="Değeri Gir"
//           onChange={(e) => onFilterChange(e.target.value)}
//         />
//       </div>
//     ),
//   },
//   {
//     header: "Oluşturulma Tarihi",
//     accessorKey: "CreationDateTime", // updated from "olusturulmaTarihi"
//     flex: "unset",
//     size: 250,
//     filterComponent: (onFilterChange: (value: string | number) => void) => (
//       <div className="table-header-filter-content">
//         <SelectInput
//           placeholder="Eşittir"
//           options={olusturulmaTarihiSelectOptions}
//           setValue={(value: number) => onFilterChange(value)}
//         />
//         <div className="second-element"></div>
//         <DateInput
//           value={todayDate}
//           onChange={(e) => onFilterChange(e.target.value)}
//         />
//       </div>
//     ),
//   },
//   {
//     header: "Güncelleme Tarihi",
//     accessorKey: "UpdateDateTime", // updated from "guncellemeTarihi"
//     flex: "unset",
//     size: 250,
//     filterComponent: (onFilterChange: (value: string | number) => void) => (
//       <div className="table-header-filter-content">
//         <SelectInput
//           placeholder="Eşittir"
//           options={guncellemeTarihiSelectOptions}
//           setValue={(value: number) => onFilterChange(value)}
//         />
//         <div className="second-element"></div>
//         <DateInput
//           value={todayDate}
//           onChange={(e) => onFilterChange(e.target.value)}
//         />
//       </div>
//     ),
//   },
//   {
//     header: "Etkilenen Müşteri Sayısı",
//     accessorKey: "AffectedCustomerCount", // updated from "etkilenenMusteriSayisi"
//     flex: "unset",
//     size: 150,
//     sortType: "numeric",
//     filterComponent: (onFilterChange: (value: string | number) => void) => (
//       <div className="table-header-filter-content">
//         <SelectInput
//           placeholder="Eşittir"
//           options={etkilenenMusteriSayisiSelectOptions}
//           setValue={(value: number) => onFilterChange(value)}
//         />
//         <div className="second-element"></div>
//         <Input
//           placeholder="Değeri Gir"
//           onChange={(e) => onFilterChange(e.target.value)}
//         />
//       </div>
//     ),
//   },
//   {
//     header: "Kaynak Kodu",
//     accessorKey: "SourceCode", // updated from "kaynakKodu"
//     flex: "unset",
//     size: 150,
//     filterComponent: (onFilterChange: (value: string | number) => void) => (
//       <div className="table-header-filter-content">
//         <SelectInput
//           placeholder="Eşittir"
//           options={kaynakKoduSelectOptions}
//           setValue={(value: number) => onFilterChange(value)}
//         />
//         <div className="second-element"></div>
//       </div>
//     ),
//   },
//   {
//     header: "İstasyon İsmi",
//     accessorKey: "StationName", // updated from "istasyonIsmi"
//     flex: "unset",
//     size: 150,
//     filterComponent: (onFilterChange: (value: string | number) => void) => (
//       <div className="table-header-filter-content">
//         <Input
//           placeholder="Değeri Gir"
//           onChange={(e) => onFilterChange(e.target.value)}
//         />
//       </div>
//     ),
//   },
//   {
//     header: "Kesinti Şebeke Unsuru GIS Adı",
//     accessorKey: "GisName", // updated from "kesintiSebekeUnsuruGisAdi"
//     flex: "unset",
//     size: 200,
//     filterComponent: (onFilterChange: (value: string | number) => void) => (
//       <div className="table-header-filter-content">
//         <Input
//           placeholder="Değeri Gir"
//           onChange={(e) => onFilterChange(e.target.value)}
//         />
//       </div>
//     ),
//   },
//   {
//     header: "Kademe",
//     accessorKey: "Step", // updated from "kademe"
//     flex: "unset",
//     size: 150,
//     filterComponent: (onFilterChange: (value: string | number) => void) => (
//       <div className="table-header-filter-content">
//         <SelectInput
//           placeholder="Eşittir"
//           options={kademeSelectOptions}
//           setValue={(value: number) => onFilterChange(value)}
//         />
//         <div className="second-element"></div>
//       </div>
//     ),
//   },
//   {
//     header: "Kullanıcı Adı",
//     accessorKey: "Username", // updated from "kullaniciAdi"
//     flex: "unset",
//     size: 150,
//     filterComponent: (onFilterChange: (value: string | number) => void) => (
//       <div className="table-header-filter-content">
//         <Input
//           placeholder="Değeri Gir"
//           onChange={(e) => onFilterChange(e.target.value)}
//         />
//       </div>
//     ),
//   },
//   {
//     header: "Neden Kodu",
//     accessorKey: "ReasonCode", // updated from "nedenKodu"
//     flex: "unset",
//     size: 150,
//     filterComponent: (onFilterChange: (value: string | number) => void) => (
//       <div className="table-header-filter-content">
//         <SelectInput
//           placeholder="Eşittir"
//           options={nedenKoduSelectOptions}
//           setValue={(value: number) => onFilterChange(value)}
//         />
//         <div className="second-element"></div>
//       </div>
//     ),
//   },
//   {
//     header: "Sebep Kodu",
//     accessorKey: "CauseCode", // updated from "sebepKodu"
//     flex: "unset",
//     size: 150,
//     filterComponent: (onFilterChange: (value: string | number) => void) => (
//       <div className="table-header-filter-content">
//         <SelectInput
//           placeholder="Eşittir"
//           options={sebepKoduSelectOptions}
//           setValue={(value: number) => onFilterChange(value)}
//         />
//         <div className="second-element"></div>
//       </div>
//     ),
//   },
//   {
//     header: "OMP ID",
//     accessorKey: "OmpId", // updated from "ompId"
//     flex: "unset",
//     size: 200,
//     filterComponent: (onFilterChange: (value: string | number) => void) => (
//       <div className="table-header-filter-content">
//         <Input
//           placeholder="Değeri Gir"
//           onChange={(e) => onFilterChange(e.target.value)}
//         />
//       </div>
//     ),
//   },
// ];

// export const outageColumns = [
//   {
//     header: "Kesinti Numarası",
//     accessorKey: "outageNumber",
//     flex: "unset",
//     size: 200,
//     sortType: "numeric", // Sort behavior
//     filterComponent: (onFilterChange: (value: string | number) => void) => (
//       <div className="table-header-filter-content">
//         <SelectInput
//           placeholder="Eşittir"
//           options={outageNumberSelectOptions}
//           setValue={(value: number) => onFilterChange(value)}
//         />
//         <div className="second-element"></div>
//         <Input
//           placeholder="Değeri Gir"
//           onChange={(e) => onFilterChange(e.target.value)}
//         />
//       </div>
//     ),
//   },
//   {
//     header: "Durum Statü",
//     accessorKey: "status",
//     flex: "unset",
//     size: 150,
//     filterComponent: (onFilterChange: (value: string | number) => void) => (
//       <div className="table-header-filter-content">
//         <SelectInput
//           placeholder="Eşittir"
//           options={statusSelectOptions}
//           setValue={(value: number) => onFilterChange(value)}
//         />
//         <div className="second-element"></div>
//       </div>
//     ),
//   },
//   {
//     header: "Kesinti Başlangıç Zamanı",
//     accessorKey: "outageStartTime",
//     flex: "unset",
//     size: 250,
//     filterComponent: (onFilterChange: (value: string | number) => void) => (
//       <div className="table-header-filter-content">
//         <SelectInput
//           placeholder="Eşittir"
//           options={outageStartTimeSelectOptions}
//           setValue={(value: number) => onFilterChange(value)}
//         />
//         <div className="second-element"></div>
//         <DateInput
//           value={todayDate}
//           onChange={(e) => onFilterChange(e.target.value)}
//         />
//       </div>
//     ),
//   },
//   {
//     header: "Tahmini Kesinti Bitiş Zamanı",
//     accessorKey: "estimatedOutageEndTime",
//     flex: "unset",
//     size: 250,
//     filterComponent: (onFilterChange: (value: string | number) => void) => (
//       <div className="table-header-filter-content">
//         <SelectInput
//           placeholder="Eşittir"
//           options={outageStartTimeSelectOptions}
//           setValue={(value: number) => onFilterChange(value)}
//         />
//         <div className="second-element"></div>
//         <DateInput
//           value={todayDate}
//           onChange={(e) => onFilterChange(e.target.value)}
//         />
//       </div>
//     ),
//   },
//   {
//     header: "İl",
//     accessorKey: "province",
//     flex: "unset",
//     filterComponent: (onFilterChange: (value: string | number) => void) => (
//       <div className="table-header-filter-content">
//         <SelectInput
//           placeholder="Eşittir"
//           options={provinceSelectOptions}
//           setValue={(value: number) => onFilterChange(value)}
//         />
//         <div className="second-element"></div>
//         <Input
//           placeholder="Değeri Gir"
//           onChange={(e) => onFilterChange(e.target.value)}
//         />
//       </div>
//     ),
//   },
//   {
//     header: "İlçe",
//     accessorKey: "district",
//     flex: "unset",
//     filterComponent: (onFilterChange: (value: string | number) => void) => (
//       <div className="table-header-filter-content">
//         <SelectInput
//           placeholder="Eşittir"
//           options={provinceSelectOptions}
//           setValue={(value: number) => onFilterChange(value)}
//         />
//         <div className="second-element"></div>
//         <Input
//           placeholder="Değeri Gir"
//           onChange={(e) => onFilterChange(e.target.value)}
//         />
//       </div>
//     ),
//   },
//   {
//     header: "Mahalle",
//     accessorKey: "neighbourhood",
//     flex: "unset",
//     filterComponent: (onFilterChange: (value: string | number) => void) => (
//       <div className="table-header-filter-content">
//         <SelectInput
//           placeholder="Eşittir"
//           options={provinceSelectOptions}
//           setValue={(value: number) => onFilterChange(value)}
//         />
//         <div className="second-element"></div>
//         <Input
//           placeholder="Değeri Gir"
//           onChange={(e) => onFilterChange(e.target.value)}
//         />
//       </div>
//     ),
//   },
//   {
//     header: "Sokak/Cadde",
//     accessorKey: "street",
//     flex: "unset",
//     filterComponent: (onFilterChange: (value: string | number) => void) => (
//       <div className="table-header-filter-content">
//         <SelectInput
//           placeholder="Eşittir"
//           options={provinceSelectOptions}
//           setValue={(value: number) => onFilterChange(value)}
//         />
//         <div className="second-element"></div>
//         <Input
//           placeholder="Değeri Gir"
//           onChange={(e) => onFilterChange(e.target.value)}
//         />
//       </div>
//     ),
//   },
//   {
//     header: "Arıza Tipi",
//     accessorKey: "faultType",
//     flex: "unset",
//     filterComponent: (onFilterChange: (value: string | number) => void) => (
//       <div className="table-header-filter-content">
//         <SelectInput
//           placeholder="Eşittir"
//           options={faultTypeSelectOptions}
//           setValue={(value: number) => onFilterChange(value)}
//         />
//         <div className="second-element"></div>
//       </div>
//     ),
//   },
//   {
//     header: "Tesisat No",
//     accessorKey: "installationNo",
//     filterComponent: (onFilterChange: (value: string | number) => void) => (
//       <div className="table-header-filter-content">
//         <SelectInput
//           placeholder="Eşittir"
//           options={provinceSelectOptions}
//           setValue={(value: number) => onFilterChange(value)}
//         />
//         <div className="second-element"></div>
//       </div>
//     ),
//   },
// ];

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
export const drawerFormsSelectOptions = [
  {
    il: [
      { displayName: "Diyarbakır", value: 1, id: 1 },
      { displayName: "Şırnak", value: 2, id: 2 },
      { displayName: "Batman", value: 3, id: 3 },
    ],
    ilce: [
      { displayName: "Kayapınar", value: 1, id: 1 },
      { displayName: "İdlib", value: 2, id: 2 },
      { displayName: "Gercüş", value: 3, id: 3 },
    ],
    mahale: [
      { displayName: "Acıbadem", value: 1, id: 1 },
      { displayName: "Bahçelievler", value: 2, id: 2 },
      { displayName: "Alsancak", value: 3, id: 3 },
    ],
    sokak: [
      { displayName: "Bağdat Caddesi", value: 1, id: 1 },
      { displayName: "Atatürk Bulvarı", value: 2, id: 2 },
      { displayName: "Kıbrıs Şehitleri Caddesi ", value: 3, id: 3 },
    ],
    istasyon: [
      { displayName: "A1", value: 1, id: 1 },
      { displayName: "A34", value: 2, id: 2 },
      { displayName: "Z22", value: 3, id: 3 },
    ],
    hucre: [
      { displayName: "H1", value: 1, id: 1 },
      { displayName: "B12", value: 2, id: 2 },
      { displayName: "C23", value: 3, id: 3 },
    ],
    cbs: [
      { displayName: "200", value: 1, id: 1 },
      { displayName: "BAH1", value: 2, id: 2 },
      { displayName: "XYZ", value: 3, id: 3 },
    ],
  },
  {
    sikayat: [
      { displayName: "YER ALTI KABLOLARI PATLAMIŞ", value: 1, id: 1 },
      { displayName: "TRAFODAN ATEŞ ÇIKIYOR", value: 2, id: 2 },
      { displayName: "MAHALLEDE ELEKTRİK YOK", value: 3, id: 3 },
    ],
    onem: [
      { displayName: "Acil", value: 1, id: 1 },
      { displayName: "Önemli", value: 2, id: 2 },
      { displayName: "Acil Değil", value: 3, id: 3 },
      { displayName: "Önemsiz", value: 4, id: 4 },
    ],
    kesinti: [
      { displayName: "Mütaahit Çalışması", value: 1, id: 1 },
      { displayName: "Bakım Çalışması", value: 2, id: 2 },
      { displayName: "Tesis Yapım İşi", value: 3, id: 3 },
    ],
  },
];
export const CancelNotificationData = [
  {
    id: 1,
    kesintiNumarası: "56525583",
    province: "Diyarbakır",
    district: "Sur",
    neighbourhood: "Diyarbakır",
    street: "Sokak",
    source: "Kaynak",
    startDate: "2024-10-22 14:00:00",
    cbsId: 12345,
  },
  {
    id: 2,
    kesintiNumarası: "56525583",
    province: "Diyarbakır",
    district: "Sur",
    neighbourhood: "Diyarbakır",
    street: "Sokak",
    source: "Kaynak",
    startDate: "2024-10-22 14:00:00",
    cbsId: 12345,
  },
  {
    id: 3,
    kesintiNumarası: "56525583",
    province: "Diyarbakır",
    district: "Sur",
    neighbourhood: "Diyarbakır",
    street: "Sokak",
    source: "Kaynak",
    startDate: "2024-10-22 14:00:00",
    cbsId: 12345,
  },
  {
    id: 4,
    kesintiNumarası: "56525583",
    province: "Diyarbakır",
    district: "Sur",
    neighbourhood: "Diyarbakır",
    street: "Sokak",
    source: "Kaynak",
    startDate: "2024-10-22 14:00:00",
    cbsId: 12345,
  },
];

export const CancelNotificationColumn = [
  {
    header: "Kesinti Numarası",
    accessorKey: "kesintiNumarası",
    flex: "unset",
    size: 150,
  },

  {
    header: "İl",
    accessorKey: "province",
    flex: "unset",
    size: 100,
  },

  {
    header: "İlçe",
    accessorKey: "district",
    flex: "unset",
    size: 100,
  },
  {
    header: "Mahalle",
    accessorKey: "neighbourhood",
    flex: "unset",
    size: 100,
  },
  {
    header: "Cadde/Sokak",
    accessorKey: "street",
    flex: "unset",
    size: 100,
  },
  {
    header: "Başlangıç Tarihi",
    accessorKey: "startDate",
    flex: "unset",
    size: 200,
  },
  {
    header: "Kesinti Kaynağı",
    accessorKey: "source",
    flex: "unset",
    size: 150,
  },
  {
    header: "CBS ID",
    accessorKey: "cbsId",
    flex: "unset",
    size: 100,
  },
];
export const plannedOutageData = [
  {
    id: 1,
    kesintiNumarası: "56525583",
    province: "Diyarbakır",
    district: "Sur",
    neighbourhood: "Diyarbakır",
    street: "Sokak",
    source: "Kaynak",
    startDate: "2024-10-22 14:00:00",
    cbsId: 12345,
  },
  {
    id: 2,
    kesintiNumarası: "56525583",
    province: "Diyarbakır",
    district: "Sur",
    neighbourhood: "Diyarbakır",
    street: "Sokak",
    source: "Kaynak",
    startDate: "2024-10-22 14:00:00",
    cbsId: 12345,
  },
  {
    id: 3,
    kesintiNumarası: "56525583",
    province: "Diyarbakır",
    district: "Sur",
    neighbourhood: "Diyarbakır",
    street: "Sokak",
    source: "Kaynak",
    startDate: "2024-10-22 14:00:00",
    cbsId: 12345,
  },
  {
    id: 4,
    kesintiNumarası: "56525583",
    province: "Diyarbakır",
    district: "Sur",
    neighbourhood: "Diyarbakır",
    street: "Sokak",
    source: "Kaynak",
    startDate: "2024-10-22 14:00:00",
    cbsId: 12345,
  },
  {
    id: 5,
    kesintiNumarası: "56525583",
    province: "Diyarbakır",
    district: "Sur",
    neighbourhood: "Diyarbakır",
    street: "Sokak",
    source: "Kaynak",
    startDate: "2024-10-22 14:00:00",
    cbsId: 12345,
  },
  {
    id: 6,
    kesintiNumarası: "56525583",
    province: "Diyarbakır",
    district: "Sur",
    neighbourhood: "Diyarbakır",
    street: "Sokak",
    source: "Kaynak",
    startDate: "2024-10-22 14:00:00",
    cbsId: 12345,
  },
];

export const plannedOutageColumn = [
  {
    header: "Kesinti Numarası",
    accessorKey: "kesintiNumarası",
    flex: "unset",
    size: 150,
  },

  {
    header: "İl",
    accessorKey: "province",
    flex: "unset",
    size: 100,
  },

  {
    header: "İlçe",
    accessorKey: "district",
    flex: "unset",
    size: 100,
  },
  {
    header: "Mahalle",
    accessorKey: "neighbourhood",
    flex: "unset",
    size: 100,
  },
  {
    header: "Cadde/Sokak",
    accessorKey: "street",
    flex: "unset",
    size: 100,
  },
  {
    header: "CBS ID",
    accessorKey: "cbsId",
    flex: "unset",
    size: 100,
  },
];
export const outageDetailsTabs = [
  {
    title: "DETAY",
    value: "data",
    id: 1,
  },
  {
    title: "BİRLEŞTİRİLMİŞ KESİNTİLER",
    value: "interruptions",
    id: 2,
  },
  {
    title: "BİLDİRİMLER",
    value: "notifications",
    id: 3,
  },
  {
    title: "İZLEYEN CİHAZLAR",
    value: "devices",
    id: 4,
  },
  {
    title: "KADEME LİSTESİ",
    value: "levels",
    id: 5,
  },
  {
    title: "DOKÜMANLAR LİSTESİ",
    value: "documents",
    id: 6,
  },
  {
    title: "LOG DETAYI",
    value: "logs",
    id: 7,
  },
];
export const outageDetailsUploadData = [
  {
    id: 1,
    documentId: "56525583",
    documentName: "Açık ",
    documentType: "foto ",
    documentSize: "12mb",
    createDate: "2024-10-22 18:00",
    creator: "Şırnak",
  },
  {
    id: 2,
    documentId: "56525583",
    documentName: "Açık ",
    documentType: "foto ",
    documentSize: "12mb",
    createDate: "2024-10-22 18:00",
    creator: "Şırnak",
  },
  {
    id: 3,
    documentId: "56525583",
    documentName: "Açık ",
    documentType: "foto ",
    documentSize: "12mb",
    createDate: "2024-10-22 18:00",
    creator: "Şırnak",
  },
  {
    id: 4,
    documentId: "56525583",
    documentName: "Açık ",
    documentType: "foto ",
    documentSize: "12mb",
    createDate: "2024-10-22 18:00",
    creator: "Şırnak",
  },
];
export const getOutageDetailsColumns = ({
  onDelete,
  onDownload,
}: {
  onDelete: (id: number) => void;
  onDownload: (id: number) => void;
}) => [
  {
    header: "Doküman Id",
    accessorKey: "documentId",
    flex: "unset",
    size: 200,
    cell: ({ getValue }) => (
      <div className="outage-document-cell">
        <PdfFileSvg />
        <span>{getValue()}</span>
      </div>
    ),
  },
  { header: "Doküman Adı", accessorKey: "documentName", flex: "unset" },
  { header: "Doküman Tipi", accessorKey: "documentType", flex: "unset" },
  { header: "Doküman Boyutu", accessorKey: "documentSize", flex: "unset" },
  { header: "Oluşturulma Tarihi", accessorKey: "createDate", flex: "unset" },
  { header: "Dokümanı Oluşturan", accessorKey: "creator", flex: "unset" },
  {
    header: "İşlemler",
    accessorKey: "actions",
    flex: "unset",
    size: 150,
    cell: ({ row }) => (
      <div className="outage-document-column-action">
        <button className="delete" onClick={() => onDelete(row.original.id)}>
          Sil
        </button>
        <button className="submit" onClick={() => onDownload(row.original.id)}>
          İndir
        </button>
      </div>
    ),
  },
];
export const outageDetailDocumentDownloadList = [
  {
    id: 1,
    img: <PdfFileSvg />,
    title: "requirements.pdf",
    size: "200 KB",
    icon: <BrokenCheckSvg />,
    complition: 30,
  },
  {
    id: 2,
    img: <PdfFileSvg />,
    title: "requirements.pdf",
    size: "200 KB",
    icon: <BrokenCheckSvg />,
    complition: 80,
  },
  {
    id: 3,
    img: <PdfFileSvg />,
    title: "requirements.pdf",
    size: "200 KB",
    icon: <TrashSvg stroke="#475467" />,
    complition: 50,
  },
];
export const detailsOutageData = [
  {
    id: 1,
    title: "Kesinti Numarası",
    value: "24215852",
  },
  {
    id: 2,
    title: "İstasyon ID",
    value: "TBC524",
  },
  {
    id: 3,
    title: "Hücre ID",
    value: "H3",
  },
  {
    id: 4,
    title: "Seviye",
    value: "57",
  },
  {
    id: 5,
    title: "İzlenme Durumu",
    value: "1",
  },
  {
    id: 6,
    title: "Üst İstasyon Adı",
    value: "TAD593",
  },
  {
    id: 7,
    title: "Üst Hücresi",
    value: "H1",
  },
  {
    id: 8,
    title: "CBS ID",
    value: "123456",
  },
  {
    id: 9,
    title: "Etkilenen Müşteri Sayısını",
    value: "123456",
  },
];
export const detailsLocationData = [
  {
    id: 1,
    title: "İl",
    value: "Diyarbakır",
  },
  {
    id: 2,
    title: "İlçe",
    value: "Kayapınar",
  },
  {
    id: 3,
    title: "Mahalle",
    value: "Peyas",
  },
  {
    id: 4,
    title: "Cadde",
    value: "Kayapınar",
  },
  {
    id: 5,
    title: "Sokak",
    value: "470",
  },
  {
    id: 6,
    title: "Bina No",
    value: "10",
  },
  {
    id: 7,
    title: "Açık Adres",
    value: "Peyas Mah. 470. Sk. XX Market yanı Kayapınar/Diyarbakır",
  },
];
export const detailsCompletionData = [
  {
    id: 1,
    title: "Şebeke Unsuru",
    value: "TM",
  },
  {
    id: 2,
    title: "Kesinti Sebebi",
    value: "Dışsal",
  },
  {
    id: 3,
    title: "Kesinti Tipi",
    value: "Bildirimsiz",
  },
  {
    id: 4,
    title: "Kesinti Kaynağı",
    value: "İletim",
  },
  {
    id: 5,
    title: "Kesintinin Nesne Türü",
    value: "Kesici",
  },
];
export const redirectOutage = [
  {
    title: "İl",
    value: "Diyarbakır",
  },
  { title: "İlçe", value: "Sur" },
];
export const energySelectOptions = {
  network: [
    { displayName: "TM", value: 1, id: 1 },
    { displayName: "FİDER ADI", value: 2, id: 2 },
    { displayName: "DM", value: 3, id: 3 },
    { displayName: "DM ÇIKIŞI", value: 4, id: 4 },
    { displayName: "KÖK", value: 5, id: 5 },
    { displayName: "KÖK ÇIKIŞI", value: 6, id: 6 },
    { displayName: "TRAFO", value: 7, id: 7 },
    { displayName: "TRAFO KOLU", value: 8, id: 8 },
  ],
  reason: [
    { displayName: "Dışsal", value: 1, id: 1 },
    { displayName: "Güvenlik", value: 2, id: 2 },
    { displayName: "Şebeke İşletmecisi", value: 3, id: 3 },
    { displayName: "Mücbir Sebep", value: 4, id: 4 },
  ],
  type: [
    { displayName: "Bildirimli", value: 1, id: 1 },
    { displayName: "Bildirimsiz", value: 2, id: 2 },
  ],
  source: [
    { displayName: "İletim", value: 1, id: 1 },
    { displayName: "Dağıtım-OG", value: 2, id: 2 },
    { displayName: "Dağıtım-AG", value: 3, id: 3 },
  ],
  object: [
    { displayName: "Kesici", value: 1, id: 1 },
    { displayName: "Ayırıcı", value: 2, id: 2 },
    { displayName: "Trafo", value: 3, id: 3 },
    { displayName: "SDK", value: 4, id: 4 },
    { displayName: "Bina", value: 5, id: 5 },
    { displayName: "Tesisat", value: 6, id: 6 },
  ],
};
export const tabTwoData = [
  {
    id: 1,
    kesintiNumarası: "12345678",
    province: "424354",
    district: "2024-10-22 14:00:00",
    neighbourhood: "-",
    number: "233400",
    name: "BDHD32",
    type: "Ortak Ata",
    cbsId: "123456",
  },
  {
    id: 2,
    kesintiNumarası: "12345678",
    province: "424354",
    district: "2024-10-22 14:00:00",
    neighbourhood: "-",
    number: "233400",
    name: "BDHD32",
    type: "Ortak Ata",
    cbsId: "123456",
  },
  {
    id: 3,
    kesintiNumarası: "12345678",
    province: "424354",
    district: "2024-10-22 14:00:00",
    neighbourhood: "-",
    number: "233400",
    name: "BDHD32",
    type: "Ortak Ata",
    cbsId: "123456",
  },
  {
    id: 4,
    kesintiNumarası: "12345678",
    province: "424354",
    district: "2024-10-22 14:00:00",
    neighbourhood: "-",
    number: "233400",
    name: "BDHD32",
    type: "Ortak Ata",
    cbsId: "123456",
  },
];
export const tabTwoColumn = [
  {
    header: "Kesinti Numarası",
    accessorKey: "kesintiNumarası",
    flex: "unset",
    size: 200,
  },

  {
    header: "Birleştiği Kesinti Numarası",
    accessorKey: "province",
    flex: "unset",
    size: 200,
  },

  {
    header: "Başlangıç Zamanı",
    accessorKey: "district",
    flex: "unset",
    size: 150,
  },
  {
    header: "Bitiş Tarihi",
    accessorKey: "neighbourhood",
    flex: "unset",
    size: 150,
  },
  {
    header: "OMP Numarası",
    accessorKey: "number",
    flex: "unset",
    size: 100,
  },
  {
    header: "OMP Adı",
    accessorKey: "name",
    flex: "unset",
    size: 100,
  },
  {
    header: "Birleşme Tipi",
    accessorKey: "type",
    flex: "unset",
    size: 100,
  },
  {
    header: "CBS ID",
    accessorKey: "cbsId",
    flex: "unset",
    size: 150,
  },
];
export const tabThreeData = [
  {
    id: 1,
    kesintiNumarası: "12345",
    province: "98765",
    district: "2024-10-22 14:00:00",
    neighbourhood: "Açık",
    type: "OMP-001",
    modem: "356789123456789",
    cbsId: 12345,
    affected: 5,
  },
  {
    id: 2,
    kesintiNumarası: "12345",
    province: "98765",
    district: "2024-10-22 14:00:00",
    neighbourhood: "Açık",
    type: "OMP-001",
    modem: "356789123456789",
    cbsId: 12345,
    affected: 5,
  },
  {
    id: 3,
    kesintiNumarası: "12345",
    province: "98765",
    district: "2024-10-22 14:00:00",
    neighbourhood: "Açık",
    type: "OMP-001",
    modem: "356789123456789",
    cbsId: 12345,
    affected: 5,
  },
  {
    id: 4,
    kesintiNumarası: "12345",
    province: "98765",
    district: "2024-10-22 14:00:00",
    neighbourhood: "Açık",
    type: "OMP-001",
    modem: "356789123456789",
    cbsId: 12345,
    affected: 5,
  },
  {
    id: 5,
    kesintiNumarası: "12345",
    province: "98765",
    district: "2024-10-22 14:00:00",
    neighbourhood: "Açık",
    type: "OMP-001",
    modem: "356789123456789",
    cbsId: 12345,
    affected: 5,
  },
  {
    id: 6,
    kesintiNumarası: "12345",
    province: "98765",
    district: "2024-10-22 14:00:00",
    neighbourhood: "Açık",
    type: "OMP-001",
    modem: "356789123456789",
    cbsId: 12345,
    affected: 5,
  },
  {
    id: 7,
    kesintiNumarası: "12345",
    province: "98765",
    district: "2024-10-22 14:00:00",
    neighbourhood: "Açık",
    type: "OMP-001",
    modem: "356789123456789",
    cbsId: 12345,
    affected: 5,
  },
];
export const tabThreeColumn = [
  {
    header: "Bildirim Numarası",
    accessorKey: "kesintiNumarası",
    flex: "unset",
  },

  {
    header: "Kesinti Numarası",
    accessorKey: "province",
    flex: "unset",
  },

  {
    header: "Bildirim Zamanı",
    accessorKey: "district",
    flex: "unset",
    size: 150,
  },
  {
    header: "Bildirimin Kaynağı",
    accessorKey: "neighbourhood",
    flex: "unset",
    size: 150,
  },

  {
    header: "OMP Adı",
    accessorKey: "type",
    flex: "unset",
    size: 100,
  },
  {
    header: "Modem IMEI",
    accessorKey: "modem",
    flex: "unset",
    size: 200,
  },
  {
    header: "CBS ID",
    accessorKey: "cbsId",
    flex: "unset",
    size: 100,
  },
  {
    header: "Etkilenen Müşteri Sayısı ",
    accessorKey: "affected",
    flex: "unset",
    size: 250,
  },
];
export const tabFourData = [
  {
    id: 1,
    kesintiNumarası: "SN123456789",
    province: "OMP-001",
    district: "OMP-A",
    source: "SCADA",
    cbsId: 12345,
  },
  {
    id: 2,
    kesintiNumarası: "SN123456789",
    province: "OMP-001",
    district: "OMP-A",
    source: "SCADA",
    cbsId: 12345,
  },
  {
    id: 3,
    kesintiNumarası: "SN123456789",
    province: "OMP-001",
    district: "OMP-A",
    source: "SCADA",
    cbsId: 12345,
  },
  {
    id: 4,
    kesintiNumarası: "SN123456789",
    province: "OMP-001",
    district: "OMP-A",
    source: "SCADA",
    cbsId: 12345,
  },
  {
    id: 5,
    kesintiNumarası: "SN123456789",
    province: "OMP-001",
    district: "OMP-A",
    source: "SCADA",
    cbsId: 12345,
  },
];
export const tabFourColumn = [
  {
    header: "Cihaz Seri Numarasıı",
    accessorKey: "kesintiNumarası",
    flex: "unset",
    size: 200,
  },

  {
    header: "OMP Numarası",
    accessorKey: "province",
    flex: "unset",
    size: 200,
  },

  {
    header: "OMP Adı",
    accessorKey: "district",
    flex: "unset",
    size: 150,
  },
  {
    header: "Kesinti Kaynağı",
    accessorKey: "source",
    flex: "unset",
    size: 150,
  },
  {
    header: "CBS ID",
    accessorKey: "cbsId",
    flex: "unset",
    size: 150,
  },
];
export const tabFiveData = [
  {
    id: 1,
    outageNo: "2343",
    outageNumber: "56525583",
    status: "Açık ",
    outageStartTime: "2024-10-22 14:00",
    estimatedOutageEndTime: "2024-10-22 18:00",
    province: "Şırnak",
    district: "Uludere",
    neighbourhood: "Aktepe",
    street: "Sumbül Sk",
    cbsId: 12345,
    ompId: 567812312,
    ompName: "OMP-A",
  },
  {
    id: 2,
    outageNo: "2343",

    outageNumber: "56525583",
    status: "Açık ",
    outageStartTime: "2024-10-22 14:00",
    estimatedOutageEndTime: "2024-10-22 18:00",
    province: "Şırnak",
    district: "Uludere",
    neighbourhood: "Aktepe",
    street: "Sumbül Sk",
    cbsId: 12345,
    ompId: 567812312,
    ompName: "OMP-A",
  },
  {
    id: 3,
    outageNo: "2343",

    outageNumber: "56525583",
    status: "Açık ",
    outageStartTime: "2024-10-22 14:00",
    estimatedOutageEndTime: "2024-10-22 18:00",
    province: "Şırnak",
    district: "Uludere",
    neighbourhood: "Aktepe",
    street: "Sumbül Sk",
    cbsId: 12345,
    ompId: 567812312,
    ompName: "OMP-A",
  },
  {
    id: 4,
    outageNo: "2343",

    outageNumber: "56525583",
    status: "Açık ",
    outageStartTime: "2024-10-22 14:00",
    estimatedOutageEndTime: "2024-10-22 18:00",
    province: "Şırnak",
    district: "Uludere",
    neighbourhood: "Aktepe",
    street: "Sumbül Sk",
    cbsId: 12345,
    ompId: 567812312,
    ompName: "OMP-A",
  },
  {
    id: 5,
    outageNo: "2343",

    outageNumber: "56525583",
    status: "Açık ",
    outageStartTime: "2024-10-22 14:00",
    estimatedOutageEndTime: "2024-10-22 18:00",
    province: "Şırnak",
    district: "Uludere",
    neighbourhood: "Aktepe",
    street: "Sumbül Sk",
    cbsId: 12345,
    ompId: 567812312,
    ompName: "OMP-A",
  },
  {
    id: 6,
    outageNo: "2343",

    outageNumber: "56525583",
    status: "Açık ",
    outageStartTime: "2024-10-22 14:00",
    estimatedOutageEndTime: "2024-10-22 18:00",
    province: "Şırnak",
    district: "Uludere",
    neighbourhood: "Aktepe",
    street: "Sumbül Sk",
    cbsId: 12345,
    ompId: 567812312,
    ompName: "OMP-A",
  },
  {
    id: 7,
    outageNo: "2343",

    outageNumber: "56525583",
    status: "Açık ",
    outageStartTime: "2024-10-22 14:00",
    estimatedOutageEndTime: "2024-10-22 18:00",
    province: "Şırnak",
    district: "Uludere",
    neighbourhood: "Aktepe",
    street: "Sumbül Sk",
    cbsId: 12345,
    ompId: 567812312,
    ompName: "OMP-A",
  },
  {
    id: 8,
    outageNo: "2343",

    outageNumber: "56525583",
    status: "Açık ",
    outageStartTime: "2024-10-22 14:00",
    estimatedOutageEndTime: "2024-10-22 18:00",
    province: "Şırnak",
    district: "Uludere",
    neighbourhood: "Aktepe",
    street: "Sumbül Sk",
    cbsId: 12345,
    ompId: 567812312,
    ompName: "OMP-A",
  },
];

export const tabFiveColumn = [
  {
    header: "Kademe No",
    accessorKey: "outageNo",
    flex: "unset",
    size: 200,
    sortType: "numeric", // Sort behavior
  },
  {
    header: "Kesinti Numarası",
    accessorKey: "outageNumber",
    flex: "unset",
    size: 200,
    sortType: "numeric", // Sort behavior
  },
  {
    header: "Başlangıç Tarihi",
    accessorKey: "outageStartTime",
    flex: "unset",
    size: 250,
  },

  {
    header: "Bitiş Tarihi",
    accessorKey: "estimatedOutageEndTime",
    flex: "unset",
    size: 250,
  },
  {
    header: "İl",
    accessorKey: "province",
    flex: "unset",
  },
  {
    header: "İlçe",
    accessorKey: "district",
    flex: "unset",
  },
  {
    header: "Mahalle",
    accessorKey: "neighbourhood",
    flex: "unset",
  },
  {
    header: "Sokak/Cadde",
    accessorKey: "street",
    flex: "unset",
  },
  {
    header: "CBS ID",
    accessorKey: "cbsId",
    flex: "unset",
  },
  {
    header: "OMP ID",
    accessorKey: "ompId",
    flex: "unset",
  },
  {
    header: "OMP Adı",
    accessorKey: "ompName",
    flex: "unset",
  },
];

export const tabSixColumn = [
  {
    header: "Tarih",
    accessorKey: "date",
    flex: "unset",
    size: 200,
    sortType: "numeric", // Sort behavior
  },
  {
    header: "Açıklama",
    accessorKey: "opening",
    flex: "unset",
    size: 200,
    sortType: "numeric", // Sort behavior
  },
  {
    header: "Kullanıcı",
    accessorKey: "closing",
    flex: "unset",
    size: 150,
  },
];
export const tabSixData = [
  {
    id: 1,
    date: "2024-10-22 14:00:00",
    opening: "Kesinti oluşturuldu",
    closing: "Otomatik",
  },
  {
    id: 2,
    date: "2024-10-22 14:00:00",
    opening: "Kesinti oluşturuldu",
    closing: "Otomatik",
  },
  {
    id: 3,
    date: "2024-10-22 14:00:00",
    opening: "Kesinti oluşturuldu",
    closing: "Otomatik",
  },
  {
    id: 4,
    date: "2024-10-22 14:00:00",
    opening: "Kesinti oluşturuldu",
    closing: "Otomatik",
  },
  {
    id: 5,
    date: "2024-10-22 14:00:00",
    opening: "Kesinti oluşturuldu",
    closing: "Otomatik",
  },
];
