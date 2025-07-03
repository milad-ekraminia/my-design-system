import SelectInput from "@/components/ui/input/select-input/select-input";
import { enumToOptions } from "../enum-converter";
import { OutageCauseTypes, OutageReasonTypes, OutageSourceTypes, OutageStatusTypes, OutageTypes, PlannedReasonTypes } from "@/definitions/enum";
import { tableFilterOptions } from "./table-options";
import DateInput from "@/components/ui/input/date-input/date-input";
import { dateFormater } from "../format-data";
import { getTodayDate } from "../get-today-date";
import { TFunction } from "i18next";
import { TableFilter } from "@/types/table-filter";
const todayDate = getTodayDate();

export const outageColumns = (
  handleRowClick: (rowData: number) => void,
  t: TFunction,
  appliedFilters: TableFilter[],
  onFilterChange: (
    key: string,
    filterType: string,
    value: string | number
  ) => void
) => [
  {
    header: "Kesinti ID",
    accessorKey: "outageID",
    flex: "unset",
    size: 200,
    sortType: "numeric",
    // filterComponent: (onFilterChange: (value: string | number) => void) => (
    //   <div className="table-header-filter-content">
    //     <SelectInput
    //       placeholder="Eşittir"
    //       options={tableFilterOptions}
    //       setValue={(value: number) => onFilterChange(value)}
    //     />
    //     <div className="second-element"></div>
    //   </div>
    // ),
    filterComponent: () => {
      // Find existing filter for this column
      const existingFilter = appliedFilters.find((f) => f.key === "outageID");

      return (
        <div className="table-header-filter-content">
          <SelectInput
            placeholder="Eşittir"
            options={tableFilterOptions}
            setValue={(value: number) => {
              onFilterChange("outageID", "equals", value);
            }}
            selected={existingFilter?.value ?? undefined} // set current value here
          />
          <div className="second-element"></div>
        </div>
      );
    },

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
        <SelectInput
          placeholder="Eşittir"
          options={tableFilterOptions}
          setValue={(value: number) => onFilterChange(value)}
        />
        <div className="second-element"></div>
      </div>
    ),
  },
  {
    header: "Başlangıç Tarihi",
    accessorKey: "startTime", // (Datepicker)
    flex: "unset",
    size: 250,
    cell: (info: any) => {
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
        <DateInput
          value={todayDate}
          onChange={(e) => onFilterChange(e.target.value)}
        />
      </div>
    ),
  },
  {
    header: "Bitiş Tarihi",
    accessorKey: "endTime",
    flex: "unset",
    size: 250,
    cell: (info: any) => {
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
        <DateInput
          value={todayDate}
          onChange={(e) => onFilterChange(e.target.value)}
        />
      </div>
    ),
  },

  {
    header: "Kesinti Süresi (S)",
    accessorKey: "OutageDurationSeconds",
    size: 150,
    sortType: "numeric",
    cell: ({ row }: any) => {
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
    filterComponent: (onFilterChange: (value: string | number) => void) => (
      <div className="table-header-filter-content">
        <SelectInput
          placeholder="Eşittir"
          options={tableFilterOptions}
          setValue={(value: number) => onFilterChange(value)}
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
          options={tableFilterOptions}
          setValue={(value: number) => onFilterChange(value)}
        />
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
          options={tableFilterOptions}
          setValue={(value: number) => onFilterChange(value)}
        />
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
        <SelectInput
          placeholder="Eşittir"
          options={tableFilterOptions}
          setValue={(value: number) => onFilterChange(value)}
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
        <SelectInput
          placeholder="Eşittir"
          options={tableFilterOptions}
          setValue={(value: number) => onFilterChange(value)}
        />
      </div>
    ),
  },
  {
    header: "Durum Kodu",
    accessorKey: "status", // (Dropdown)
    flex: "unset",
    size: 150,
    cell: ({ row }: any) => {
      const raw = row.original;
      const statusKey = OutageStatusTypes[raw?.status]; // e.g., "Planned"
      const translated = statusKey
        ? t(`Enum.${statusKey}`, { defaultValue: statusKey })
        : "-";

      return <>{translated}</>;
    },
    filterComponent: (onFilterChange: (value: string | number) => void) => (
      <div className="table-header-filter-content">
        <SelectInput
          placeholder="Eşittir"
          options={enumToOptions(OutageStatusTypes)}
          setValue={(value: number) => onFilterChange(value)}
        />
      </div>
    ),
  },

  {
    header: "Planlı Kesinti Neden Kodu",
    accessorKey: "plannedOutageReason", // (Dropdown)
    flex: "unset",
    size: 250,
    cell: ({ row }: any) => {
      const raw = row.original; // your ISO date string
      const plannedOutageReason = PlannedReasonTypes[raw?.plannedOutageReason]; // e.g., "Planned"
      const translated = plannedOutageReason
        ? t(`Enum.${plannedOutageReason}`, {
            defaultValue: plannedOutageReason,
          })
        : "-";

      return <>{translated}</>;
    },
    filterComponent: (onFilterChange: (value: string | number) => void) => (
      <div className="table-header-filter-content">
        <SelectInput
          placeholder="Eşittir"
          options={enumToOptions(PlannedReasonTypes)}
          setValue={(value: number) => onFilterChange(value)}
        />
      </div>
    ),
  },
  {
    header: "Planlanan Başlangıç",
    accessorKey: "plannedStart",
    flex: "unset",
    size: 250,
    cell: (info: any) => {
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
        <DateInput
          value={todayDate}
          onChange={(e) => onFilterChange(e.target.value)}
        />
      </div>
    ),
  },
  {
    header: "Planlanan Bitiş",
    accessorKey: "plannedEnd",
    flex: "unset",
    size: 250,
    cell: (info: any) => {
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
    cell: ({ row }: any) => {
      const raw = row.original; // your ISO date string
      const outageType = OutageTypes[raw?.outageType]; // e.g., "Planned"
      const translated = outageType
        ? t(`Enum.${outageType}`, {
            defaultValue: outageType,
          })
        : "-";

      return <>{translated}</>;
    },
    filterComponent: (onFilterChange: (value: string | number) => void) => (
      <div className="table-header-filter-content">
        <SelectInput
          placeholder="Eşittir"
          options={enumToOptions(OutageTypes)}
          setValue={(value: number) => onFilterChange(value)}
        />
      </div>
    ),
  },
  {
    header: "Kesinti Kaynağı",
    accessorKey: "outageSource", // (Dropdown)
    flex: "unset",
    size: 150,
    cell: ({ row }: any) => {
      const raw = row.original; // your ISO date string
      const outageSource = OutageSourceTypes[raw?.outageSource]; // e.g., "Planned"
      const translated = outageSource
        ? t(`Enum.${outageSource}`, {
            defaultValue: outageSource,
          })
        : "-";

      return <>{translated}</>;
    },
    filterComponent: (onFilterChange: (value: string | number) => void) => (
      <div className="table-header-filter-content">
        <SelectInput
          placeholder="Eşittir"
          options={enumToOptions(OutageSourceTypes)}
          setValue={(value: number) => onFilterChange(value)}
        />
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
          options={tableFilterOptions}
          setValue={(value: number) => onFilterChange(value)}
        />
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
          options={tableFilterOptions}
          setValue={(value: number) => onFilterChange(value)}
        />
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
        <SelectInput
          placeholder="Eşittir"
          options={tableFilterOptions}
          setValue={(value: number) => onFilterChange(value)}
        />
      </div>
    ),
  },
  {
    header: "Oluşturulma Tarihi",
    accessorKey: "createdAt",
    flex: "unset",
    size: 250,
    cell: (info: any) => {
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
        <DateInput
          value={todayDate}
          onChange={(e) => onFilterChange(e.target.value)}
        />
      </div>
    ),
  },
  {
    header: "Güncelleme Tarihi",
    accessorKey: "updatedAt",
    flex: "unset",
    size: 250,
    cell: (info: any) => {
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
        <SelectInput
          placeholder="Eşittir"
          options={tableFilterOptions}
          setValue={(value: number) => onFilterChange(value)}
        />
      </div>
    ),
  },
  {
    header: "Kaynak Kodu",
    accessorKey: "source", // (Dropdown)
    flex: "unset",
    size: 250,
    cell: ({ row }: any) => {
      const raw = row.original; // your ISO date string

      const source = OutageSourceTypes[raw?.source]; // e.g., "Planned"
      const translated = source
        ? t(`Enum.${source}`, {
            defaultValue: source,
          })
        : "-";

      return <>{translated}</>;
    },
    filterComponent: (onFilterChange: (value: string | number) => void) => (
      <div className="table-header-filter-content">
        <SelectInput
          placeholder="Eşittir"
          options={enumToOptions(OutageSourceTypes)}
          setValue={(value: number) => onFilterChange(value)}
        />
      </div>
    ),
  },
  {
    header: "İstasyon İsmi",
    accessorKey: "", // (Dropdown)
    flex: "unset",
    size: 150,
    cell: ({ row }: any) => {
      const station = row.original.stationName || "-";
      const component = row.original.componentName || "-";
      return `${station} / ${component}`;
    },
    filterComponent: (onFilterChange: (value: string | number) => void) => (
      <div className="table-header-filter-content">
        <SelectInput
          placeholder="Eşittir"
          options={tableFilterOptions}
          setValue={(value: number) => onFilterChange(value)}
        />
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
        <SelectInput
          placeholder="Eşittir"
          options={tableFilterOptions}
          setValue={(value: number) => onFilterChange(value)}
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
        <SelectInput
          placeholder="Eşittir"
          options={tableFilterOptions}
          setValue={(value: number) => onFilterChange(value)}
        />
      </div>
    ),
  },
  // todo fix
  {
    header: "Kullanıcı Adı",
    id: "customUserName", // use `id` instead of `accessorKey`
    size: 150,
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    cell: ({ row }: any) => {
      return "System";
    },
    filterComponent: (onFilterChange: (value: string | number) => void) => (
      <div className="table-header-filter-content">
        <SelectInput
          placeholder="Eşittir"
          options={tableFilterOptions}
          setValue={(value: number) => onFilterChange(value)}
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
    cell: ({ row }: any) => {
      const info = row.original;
      const cause = OutageCauseTypes[info?.cause]; // e.g., "Planned"
      const translated = cause
        ? t(`Enum.${cause}`, {
            defaultValue: cause,
          })
        : "-";

      return <>{translated}</>;
    },
    filterComponent: (onFilterChange: (value: string | number) => void) => (
      <div className="table-header-filter-content">
        <SelectInput
          placeholder="Eşittir"
          options={enumToOptions(OutageCauseTypes)}
          setValue={(value: number) => onFilterChange(value)}
        />
      </div>
    ),
  },
  {
    header: "Sebep Kodu",
    accessorKey: "reason", // (Dropdown)
    flex: "unset",
    size: 350,
    cell: ({ row }: any) => {
      const raw = row.original; // your ISO date string
      const reason = OutageReasonTypes[raw?.reason]; // e.g., "Planned"
      const translated = reason
        ? t(`Enum.${reason}`, {
            defaultValue: reason,
          })
        : "-";

      return <>{translated}</>;
    },
    filterComponent: (onFilterChange: (value: string | number) => void) => (
      <div className="table-header-filter-content">
        <SelectInput
          placeholder="Eşittir"
          options={enumToOptions(OutageReasonTypes)}
          setValue={(value: number) => onFilterChange(value)}
        />
      </div>
    ),
  },
];