import { BrokenCheckSvg } from "@/assets/icons/broken-check-svg";
import { PdfFileSvg } from "@/assets/icons/pdf-file-svg";
import { TrashSvg } from "@/assets/icons/trash-svg";
import DateInput from "@/components/ui/input/date-input/date-input";
import { Input } from "@/components/ui/input/Input";
import SelectInput from "@/components/ui/input/select-input/select-input";
import { TextArea } from "@/components/ui/input/textarea/textarea";
import { dateFormater } from "../format-data";
import { getTodayDate } from "../get-today-date";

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

export const outageColumns = (handleRowClick: (rowData: number) => void) => [
  {
    header: "Kesinti ID",
    accessorKey: "outageID",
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

    // cell: ({ getValue }) => (
    //   <button
    //     className="outage-document-cell"
    //     onClick={() => handleRowClick(getValue())}
    //     style={{
    //       cursor: "pointer",
    //       color: "blue",
    //       background: "none",
    //       fontSize: "16px",
    //       textDecorationLine: "underline",
    //     }}
    //   >
    //     <span>{getValue()}</span>
    //   </button>
    // ),
    cell: ({ row }: any) => {
      const info = row.original;

      return (
        <button
          className="outage-document-cell"
          onClick={() => handleRowClick(info)}
          style={{
            cursor: "pointer",
            color: "blue",
            background: "none",
            fontSize: "16px",
            textDecorationLine: "underline",
          }}
        >
          <span>{info?.outageID}</span>
        </button>
      );
    },
  },
  {
    header: "Wfm Dış ID",
    accessorKey: "wfmExternalId", // (Input)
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
    header: "Başlangıç Tarihi",
    accessorKey: "startTime", // (Datepicker)
    flex: "unset",
    size: 250,
    cell: (info) => {
      const raw = info.getValue();
      if (!raw) return "-";

      const year = Number(raw.slice(0, 4));
      if (year < 2000) return "-";

      return dateFormater(raw);
    },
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
    accessorKey: "endTime", // (Datepicker)
    flex: "unset",
    size: 250,
    cell: (info) => {
      const raw = info.getValue(); // your ISO date string

      // no value?
      if (!raw) return "-";

      // pull out the year and bail if < 2000
      const year = Number(raw.slice(0, 4));
      if (year < 2000) return "-";

      // otherwise format as normal
      return dateFormater(raw);
    },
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
    accessorKey: "OutageDurationSeconds", // Use `id` instead of `accessorKey` for computed columns
    size: 150,
    sortType: "numeric",
    cell: ({ row }) => {
      const start = new Date(row.original.startTime);
      const end = new Date(row.original.endTime);

      if (isNaN(start.getTime()) || isNaN(end.getTime())) return "-";

      const diffInMinutes = Math.floor(
        (end.getTime() - start.getTime()) / 60000
      );
      if (diffInMinutes < 0) return "-";

      const hours = Math.floor(diffInMinutes / 60);
      const minutes = diffInMinutes % 60;

      return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(
        2,
        "0"
      )}`;
    },
    filterComponent: (onFilterChange) => (
      <div className="table-header-filter-content">
        <Input
          placeholder="Değeri Gir (Dakika)"
          onChange={(e) => onFilterChange(e.target.value)}
        />
      </div>
    ),
  },
  {
    header: "Şehir",
    accessorKey: "city", // (Dropdown)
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
    accessorKey: "district", // (Dropdown)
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
    accessorKey: "neighborhood", // (Input)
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
    accessorKey: "street", // (Input)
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
    accessorKey: "description", // (Textarea)
    flex: "unset",
    size: 200,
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
    accessorKey: "status", // (Dropdown)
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
    header: "Planlı Kesinti Neden Kodu",
    accessorKey: "plannedOutageReason", // (Dropdown)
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
    accessorKey: "plannedStart", // (Datepicker)
    flex: "unset",
    size: 250,
    cell: (info) => {
      const raw = info.getValue(); // your ISO date string

      // no value?
      if (!raw) return "-";

      // pull out the year and bail if < 2000
      const year = Number(raw.slice(0, 4));
      if (year < 2000) return "-";

      // otherwise format as normal
      return dateFormater(raw);
    },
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
    accessorKey: "plannedEnd", // (Datepicker)
    flex: "unset",
    size: 250,
    cell: (info) => {
      const raw = info.getValue(); // your ISO date string

      // no value?
      if (!raw) return "-";

      // pull out the year and bail if < 2000
      const year = Number(raw.slice(0, 4));
      if (year < 2000) return "-";

      // otherwise format as normal
      return dateFormater(raw);
    },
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
    accessorKey: "outageType", // (Dropdown)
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
    header: "Kesinti Kaynağı",
    accessorKey: "outageSourceTypeId", // (Dropdown)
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
    header: "Kesinti Nedeni",
    accessorKey: "OutageReasonTypeId", // (Dropdown)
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
    header: "Kesinti Sebebi",
    accessorKey: "OutageCauseTypeId", // (Dropdown)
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
    accessorKey: "gisId", // (Input)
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
    accessorKey: "createdAt", // (Datepicker)
    flex: "unset",
    size: 250,
    cell: (info) => {
      const raw = info.getValue(); // your ISO date string

      // no value?
      if (!raw) return "-";

      // pull out the year and bail if < 2000
      const year = Number(raw.slice(0, 4));
      if (year < 2000) return "-";

      // otherwise format as normal
      return dateFormater(raw);
    },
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
    accessorKey: "updatedAt", // (Datepicker)
    flex: "unset",
    size: 250,
    cell: (info) => {
      const raw = info.getValue(); // your ISO date string

      // no value?
      if (!raw) return "-";

      // pull out the year and bail if < 2000
      const year = Number(raw.slice(0, 4));
      if (year < 2000) return "-";

      // otherwise format as normal
      return dateFormater(raw);
    },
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
    accessorKey: "totalAffectedSubscribers", // (Input)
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
    accessorKey: "source", // (Dropdown)
    flex: "unset",
    size: 250,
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
    accessorKey: "", // (Dropdown)
    flex: "unset",
    size: 150,
    cell: ({ row }) => {
      const station = row.original.stationName || "-";
      const component = row.original.componentName || "-";
      return `${station} / ${component}`;
    },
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
    accessorKey: "gisId", // (Input)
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
    accessorKey: "step", // (Input)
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
  // todo fix
  {
    header: "Kullanıcı Adı",
    id: "customUserName", // use `id` instead of `accessorKey`
    size: 150,
    cell: ({ row }) => {
      return "System"; // or whatever logic you want here
    },
    filterComponent: (onFilterChange: (value: string | number) => void) => (
      <div className="table-header-filter-content">
        <Input
          placeholder="Değeri Gir"
          onChange={(e) => onFilterChange(e.target.value)}
        />
      </div>
    ),
  },

  // todo unkown
  {
    header: "Neden Kodu",
    accessorKey: "cause", // (Dropdown)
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
    accessorKey: "reason", // (Dropdown)
    flex: "unset",
    size: 350,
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

export const plannedOutageColumn = (
  handleRowClick: (rowData: number, type: string) => void
) => [
  {
    header: "Kesinti Numarası",
    accessorKey: "kesintiNumarası",
    flex: "unset",
    size: 150,

    cell: ({ getValue }) => (
      <button
        className="outage-document-cell"
        onClick={() => handleRowClick(getValue(), "outage")}
        style={{
          cursor: "pointer",
          color: "blue",
          background: "none",
          fontSize: "16px",
          textDecorationLine: "underline",
        }}
      >
        <span>{getValue()}</span>
      </button>
    ),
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
export const archiveOutageData = [
  {
    id: 1,
    kesintiNumarası: "56525583",
    province: "Diyarbakır",
    district: "Sur",
    neighbourhood: "Diyarbakır",
    street: "Sokak",
    source: "Kaynak",
    startDate: "2024-10-22 14:00:00",
    endDate: "2024-10-22 14:00:00",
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
    endDate: "2024-10-22 14:00:00",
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
    endDate: "2024-10-22 14:00:00",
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
    endDate: "2024-10-22 14:00:00",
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
    endDate: "2024-10-22 14:00:00",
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
    endDate: "2024-10-22 14:00:00",
    cbsId: 12345,
  },
];

export const archiveOutageColumn = (
  handleRowClick: (rowData: number, type: string) => void
) => [
  {
    header: "Kesinti Numarası",
    accessorKey: "kesintiNumarası",
    flex: "unset",
    size: 150,

    cell: ({ getValue }) => (
      <button
        className="outage-document-cell"
        onClick={() => handleRowClick(getValue(), "outage")}
        style={{
          cursor: "pointer",
          color: "blue",
          background: "none",
          fontSize: "16px",
          textDecorationLine: "underline",
        }}
      >
        <span>{getValue()}</span>
      </button>
    ),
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
  {
    header: "Etkilenen Müşteri Sayısı",
    accessorKey: "source",
    flex: "unset",
    size: 200,
  },
  {
    header: "Başlangıç Tarihi",
    accessorKey: "startDate",
    flex: "unset",
    size: 200,
  },
  {
    header: "Bitiş Tarihi",
    accessorKey: "endDate",
    flex: "unset",
    size: 200,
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
    title: "DOKÜMANLAR",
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
        <button className="submit" onClick={() => onDelete(row.original.id)}>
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
    value: "outageId",
  },
  {
    id: 2,
    title: "İstasyon Adı",
    value: "stationName",
  },
  {
    id: 3,
    title: "Kesinti Noktası",
    value: "ompName",
  },
  {
    id: 4,
    title: "Seviye",
    value: "treeLevel",
  },
  {
    id: 5,
    title: "İzlenme Durumu",
    value: "outageStatusTypeId",
  },
  {
    id: 6,
    title: "Kesinti Kaynağı",
    value: "parentStationName",
  },
  {
    id: 7,
    title: "Üst Kesinti Noktası",
    value: "parentOmpName",
  },
  {
    id: 8,
    title: "CBS ID",
    value: "cbsId",
  },
  {
    id: 9,
    title: "Etkilenen Abone Sayısı",
    value: "affectedCustomerCount",
  },
];
export const detailsLocationData = [
  {
    id: 1,
    title: "İl",
    value: "stationId",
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
  // {
  //   id: 4,
  //   title: "Cadde",
  //   value: "Kayapınar",
  // },
  // {
  //   id: 5,
  //   title: "Sokak",
  //   value: "470",
  // },
  // {
  //   id: 6,
  //   title: "Bina No",
  //   value: "10",
  // },
  // {
  //   id: 7,
  //   title: "Açık Adres",
  //   value: "Peyas Mah. 470. Sk. XX Market yanı Kayapınar/Diyarbakır",
  // },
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
export const tabTwoColumn = (
  handleRowClick: (rowData: number, type: string) => void
) => [
  {
    header: "Kesinti Numarası",
    accessorKey: "outageId",
    flex: "unset",
    size: 200,
    cell: ({ getValue }: any) => (
      <button
        className="outage-document-cell"
        onClick={() => handleRowClick(getValue(), "outage")}
        style={{
          cursor: "pointer",
          color: "blue",
          background: "none",
          fontSize: "16px",
          textDecorationLine: "underline",
        }}
      >
        <span>{getValue()}</span>
      </button>
    ),
  },

  {
    header: "Birleştiği Kesinti Numarası",
    accessorKey: "mergedOutageId",
    flex: "unset",
    size: 200,
  },

  {
    header: "Başlangıç Zamanı",
    accessorKey: "startDateTime",
    flex: "unset",
    size: 150,
    cell: (info: any) => {
      const raw = info.getValue();
      if (!raw) return "-";

      const year = Number(raw.slice(0, 4));
      if (year < 2000) return "-";

      return dateFormater(raw);
    },
  },
  {
    header: "Bitiş Tarihi",
    accessorKey: "endDateTime",
    flex: "unset",
    size: 150,
    cell: (info: any) => {
      const raw = info.getValue();
      if (!raw) return "-";

      const year = Number(raw.slice(0, 4));
      if (year < 2000) return "-";

      return dateFormater(raw);
    },
  },
  {
    header: "OMP Numarası",
    accessorKey: "ompId",
    flex: "unset",
    size: 100,
  },
  {
    header: "OMP Adı",
    accessorKey: "ompName",
    flex: "unset",
    size: 100,
  },
  {
    header: "Birleşme Tipi",
    accessorKey: "outageStatusType",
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
export const tabThreeColumn = (
  handleRowClick: (rowData: number, type: string) => void
) => [
  {
    header: "Bildirim Numarası",
    accessorKey: "notificationId",
    flex: "unset",
    cell: ({ getValue }: any) => (
      <button
        className="outage-document-cell"
        onClick={() => handleRowClick(getValue(), "notification")}
        style={{
          cursor: "pointer",
          color: "blue",
          background: "none",
          fontSize: "16px",
          textDecorationLine: "underline",
        }}
      >
        <span>{getValue()}</span>
      </button>
    ),
  },

  {
    header: "Kesinti Numarası",
    accessorKey: "outageId",
    flex: "unset",
    cell: ({ getValue }: any) => (
      <button
        className="outage-document-cell"
        onClick={() => handleRowClick(getValue(), "outage")}
        style={{
          cursor: "pointer",
          color: "blue",
          background: "none",
          fontSize: "16px",
          textDecorationLine: "underline",
        }}
      >
        <span>{getValue()}</span>
      </button>
    ),
  },

  {
    header: "Bildirim Zamanı",
    accessorKey: "startDateTime",
    flex: "unset",
    size: 150,
    cell: (info: any) => {
      const raw = info.getValue();
      if (!raw) return "-";

      const year = Number(raw.slice(0, 4));
      if (year < 2000) return "-";

      return dateFormater(raw);
    },
  },
  {
    header: "Bildirimin Kaynağı",
    accessorKey: "sourceSystemId",
    flex: "unset",
    size: 150,
  },
  {
    header: "il",
    accessorKey: "",
    flex: "unset",
    size: 100,
  },
  {
    header: "ilçe",
    accessorKey: "",
    flex: "unset",
    size: 100,
  },
  {
    header: "mahalle ",
    accessorKey: "",
    flex: "unset",
    size: 100,
  },

  {
    header: "OMP Adı",
    accessorKey: "ompName",
    flex: "unset",
    size: 200,
  },
  {
    header: "Tesisat Numarası",
    accessorKey: "installationId",
    flex: "unset",
    size: 200,
  },
  {
    header: "Enerji Durumu",
    accessorKey: "energyState",
    flex: "unset",
    size: 100,
  },
  {
    header: "CBS ID",
    accessorKey: "cbsId",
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
    header: "Cihaz Seri Numarası",
    accessorKey: "sourceSystemDeviceId",
    flex: "unset",
    size: 200,
  },

  {
    header: "OMP Numarası",
    accessorKey: "ompId",
    flex: "unset",
    size: 200,
  },

  {
    header: "OMP Adı",
    accessorKey: "ompName",
    flex: "unset",
    size: 150,
  },
  {
    header: "CBS ID",
    accessorKey: "cbsId",
    flex: "unset",
    size: 150,
  },
  {
    header: "Kaynak Sistem",
    accessorKey: "sourceSystemId",
    flex: "unset",
    size: 150,
  },
  {
    header: "Enerji Gitti Bildirimi",
    accessorKey: "isIncomingFalse",
    flex: "unset",
    size: 150,
  },
  {
    header: "Enerji Geldi Bildirimi",
    accessorKey: "isIncomingTrue",
    flex: "unset",
    size: 150,
  },
  {
    header: "Periyodik Sorgu",
    accessorKey: "isCesData",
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

export const tabFiveColumn = (
  handleRowClick: (rowData: number, type: string) => void
) => [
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
    // cell: ({ getValue }) => (
    //   <button
    //     className="outage-document-cell"
    //     onClick={() => handleRowClick(getValue(), "outage")}
    //     style={{
    //       cursor: "pointer",
    //       color: "blue",
    //       background: "none",
    //       fontSize: "16px",
    //       textDecorationLine: "underline",
    //     }}
    //   >
    //     <span>{getValue()}</span>
    //   </button>
    // ),
    cell: ({ row }: any) => {
      const info = row.original;

      return (
        <button
          className="outage-document-cell"
          onClick={() => handleRowClick(info, "outage")}
          style={{
            cursor: "pointer",
            color: "blue",
            background: "none",
            fontSize: "16px",
            textDecorationLine: "underline",
          }}
        >
          <span>{info?.outageNumber}</span>
        </button>
      );
    },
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
