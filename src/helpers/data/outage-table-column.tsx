import { enumToOptions } from "../enum-converter";
import {
  // OutageCauseTypes,
  // OutageReasonTypes,
  OutageSourceTypes,
  OutageStatusTypes,
  OutageTypes,
  PlannedReasonTypes,
} from "@/definitions/enum";
import { dateFormater } from "../format-data";
import { TFunction } from "i18next";
import { TableFilter } from "@/types/table-filter";
import {
  DateRangeFilter,
  TextFilter,
} from "@/components/ui/Table/filter-items/filter-items";
import MultiSelectInput from "@/components/ui/input/multi-select-input/multi-select-input";

const noop = () => {};

export const outageColumns = (
  handleRowClick: (rowData: number) => void,
  t: TFunction,
  appliedFilters: TableFilter[] = [],
  onFilterChange?: (
    key: string,
    filterType: string,
    value: string | number | { start?: string; end?: string }
  ) => void
) => [
  {
    header: "Kesinti ID",
    accessorKey: "outageID",
    flex: "unset",
    size: 200,
    sortType: "numeric",
    filterComponent: () => {
      // Find existing filter for this column
      const existingFilter = appliedFilters.find((f) => f.key === "outageID");

      return (
        <TextFilter
          columnKey="outageID"
          value={(existingFilter?.value as string) ?? ""}
          filterType={existingFilter?.filterType ?? "equals"}
          onFilterChange={onFilterChange ?? noop}
        />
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
    filterComponent: () => {
      // Find existing filter for this column
      const existingFilter = appliedFilters.find(
        (f) => f.key === "wfmExternalId"
      );

      return (
        <TextFilter
          columnKey="wfmExternalId"
          value={(existingFilter?.value as string) ?? ""}
          filterType={existingFilter?.filterType ?? "equals"}
          onFilterChange={onFilterChange ?? noop}
        />
      );
    },
  },
  {
    header: "Başlangıç Tarihi",
    accessorKey: "startTime",
    size: 250,
    cell: (info: any) => {
      const raw = info.getValue();
      if (!raw) return "-";
      const year = Number(raw.slice(0, 4));
      if (year < 2000) return "-";
      return dateFormater(raw);
    },
    filterComponent: () => {
      const filter = appliedFilters.find(
        (f) => f.key === "startTime" && f.filterType === "between"
      );

      const value = (filter?.value ?? { start: "", end: "" }) as {
        start?: string;
        end?: string;
      };

      return (
        <DateRangeFilter
          onFilterChange={onFilterChange ?? noop}
          value={value}
          type={"startTime"}
        />
      );
    },
  },
  {
    header: "Bitiş Tarihi",
    accessorKey: "endTime",
    size: 250,
    cell: ({ getValue }: any) => {
      const raw = getValue();
      if (!raw || Number(raw.slice(0, 4)) < 2000) return "-";
      return dateFormater(raw);
    },
    filterComponent: () => {
      const filter = appliedFilters.find(
        (f) => f.key === "endTime" && f.filterType === "between"
      );

      const value = (filter?.value ?? { start: "", end: "" }) as {
        start?: string;
        end?: string;
      };

      return (
        <DateRangeFilter
          onFilterChange={onFilterChange ?? noop}
          value={value}
          type={"endTime"}
        />
      );
    },
  },
  {
    header: "Kesinti Süresi (S)",
    accessorKey: "OutageDurationSeconds",
    size: 150,
    sortType: "numeric",
    cell: ({ row }: any) => {
      const start: any = new Date(row.original.startTime);
      const end: any = new Date(row.original.endTime);
      if (isNaN(start.getTime()) || isNaN(end.getTime())) return "-";
      const diff = Math.floor((end - start) / 60000);
      return diff < 0
        ? "-"
        : `${String(Math.floor(diff / 60)).padStart(2, "0")}:${String(
            diff % 60
          ).padStart(2, "0")}`;
    },
    filterComponent: () => {
      const existingFilter = appliedFilters.find(
        (f) => f.key === "OutageDurationSeconds"
      );

      return (
        <TextFilter
          columnKey="OutageDurationSeconds"
          value={(existingFilter?.value as string) ?? ""}
          filterType={existingFilter?.filterType ?? "equals"}
          onFilterChange={onFilterChange ?? noop}
        />
      );
    },
  },
  {
    header: "Şehir",
    accessorKey: "city",
    size: 150,
    filterComponent: () => {
      const existingFilter = appliedFilters.find((f) => f.key === "city");

      return (
        <TextFilter
          columnKey="city"
          value={(existingFilter?.value as string) ?? ""}
          filterType={existingFilter?.filterType ?? "equals"}
          onFilterChange={onFilterChange ?? noop}
        />
      );
    },
  },
  {
    header: "İlçe",
    accessorKey: "district",
    size: 150,
    filterComponent: () => {
      const existingFilter = appliedFilters.find((f) => f.key === "district");

      return (
        <TextFilter
          columnKey="district"
          value={(existingFilter?.value as string) ?? ""}
          filterType={existingFilter?.filterType ?? "equals"}
          onFilterChange={onFilterChange ?? noop}
        />
      );
    },
  },
  {
    header: "Mahalle/Semt",
    accessorKey: "neighborhood",
    size: 150,
    filterComponent: () => {
      const existingFilter = appliedFilters.find(
        (f) => f.key === "neighborhood"
      );

      return (
        <TextFilter
          columnKey="neighborhood"
          value={(existingFilter?.value as string) ?? ""}
          filterType={existingFilter?.filterType ?? "equals"}
          onFilterChange={onFilterChange ?? noop}
        />
      );
    },
  },
  {
    header: "Açıklama",
    accessorKey: "description",
    size: 200,
    filterComponent: () => {
      const existingFilter = appliedFilters.find(
        (f) => f.key === "description"
      );

      return (
        <TextFilter
          columnKey="description"
          value={(existingFilter?.value as string) ?? ""}
          filterType={existingFilter?.filterType ?? "equals"}
          onFilterChange={onFilterChange ?? noop}
        />
      );
    },
  },
  {
    header: "Durum Kodu",
    accessorKey: "status",
    size: 150,
    cell: ({ row }: any) => {
      const translated = OutageStatusTypes[row.original.status];
      return <>{translated ? t(`Enum.${translated}`) : "-"}</>;
    },
    filterComponent: () => {
      const existingFilter = appliedFilters.find((f) => f.key === "status");

      return (
        <MultiSelectInput
          options={enumToOptions(OutageStatusTypes).map((o) => ({
            ...o,
            displayName: t(`Enum.${o.displayName}`),
          }))}
          placeholder="Seçiniz"
          setValue={(value: any) => onFilterChange?.("status", "equals", value)}
          selected={existingFilter?.value as any}
        />
      );
    },
  },
  {
    header: "Planlı Kesinti Neden Kodu",
    accessorKey: "plannedOutageReason",
    size: 250,
    cell: ({ row }: any) => {
      const key = PlannedReasonTypes[row.original.plannedOutageReason];
      return <>{key ? t(`Enum.${key}`) : "-"}</>;
    },
    filterComponent: () => {
      const existingFilter = appliedFilters.find(
        (f) => f.key === "plannedOutageReason"
      );

      return (
        <MultiSelectInput
          options={enumToOptions(PlannedReasonTypes).map((o) => ({
            ...o,
            displayName: t(`Enum.${o.displayName}`),
          }))}
          placeholder="Seçiniz"
          setValue={(value: any) =>
            onFilterChange?.("plannedOutageReason", "equals", value)
          }
          selected={existingFilter?.value as any}
        />
      );
    },
  },
  {
    header: "Planlanan Başlangıç",
    accessorKey: "plannedStart",
    size: 250,
    cell: ({ getValue }: any) => {
      const raw = getValue();
      return raw && Number(raw.slice(0, 4)) >= 2000 ? dateFormater(raw) : "-";
    },
    filterComponent: () => {
      const filter = appliedFilters.find(
        (f) => f.key === "plannedStart" && f.filterType === "between"
      );

      const value = (filter?.value ?? { start: "", end: "" }) as {
        start?: string;
        end?: string;
      };

      return (
        <DateRangeFilter
          onFilterChange={onFilterChange ?? noop}
          value={value}
          type={"plannedStart"}
        />
      );
    },
  },
  {
    header: "Planlanan Bitiş",
    accessorKey: "plannedEnd",
    size: 250,
    cell: ({ getValue }: any) => {
      const raw = getValue();
      return raw && Number(raw.slice(0, 4)) >= 2000 ? dateFormater(raw) : "-";
    },
    filterComponent: () => {
      const filter = appliedFilters.find(
        (f) => f.key === "plannedEnd" && f.filterType === "between"
      );

      const value = (filter?.value ?? { start: "", end: "" }) as {
        start?: string;
        end?: string;
      };

      return (
        <DateRangeFilter
          onFilterChange={onFilterChange ?? noop}
          value={value}
          type={"plannedEnd"}
        />
      );
    },
  },
  {
    header: "Kesinti Tipi",
    accessorKey: "outageType",
    size: 150,
    cell: ({ row }: any) => {
      const key = OutageTypes[row.original.outageType];
      return <>{key ? t(`Enum.${key}`) : "-"}</>;
    },
    filterComponent: () => {
      const existingFilter = appliedFilters.find((f) => f.key === "outageType");

      return (
        <MultiSelectInput
          options={enumToOptions(OutageTypes).map((o) => ({
            ...o,
            displayName: t(`Enum.${o.displayName}`),
          }))}
          placeholder="Seçiniz"
          setValue={(value: any) =>
            onFilterChange?.("outageType", "equals", value)
          }
          selected={existingFilter?.value as any}
        />
      );
    },
  },
  // {
  //   header: "Kesinti Kaynağı",
  //   accessorKey: "outageSource",
  //   size: 150,
  //   cell: ({ row }: any) => {
  //     const key = OutageSourceTypes[row.original.outageSource];
  //     return <>{key ? t(`Enum.${key}`) : "-"}</>;
  //   },
  //   filterComponent: () => {
  //     const existingFilter = appliedFilters.find(
  //       (f) => f.key === "outageSource"
  //     );

  //     return (
  //       <MultiSelectInput
  //         options={enumToOptions(OutageSourceTypes).map((o) => ({
  //           ...o,
  //           displayName: t(`Enum.${o.displayName}`),
  //         }))}
  //         placeholder="Seçiniz"
  //         setValue={(value: any) =>
  //           onFilterChange?.("outageSource", "equals", value)
  //         }
  //         selected={existingFilter?.value as any}
  //       />
  //     );
  //   },
  // },
  {
    header: "Kesinti Nedeni",
    accessorKey: "OutageReasonTypeId",
    size: 150,
    filterComponent: () => {
      const existingFilter = appliedFilters.find(
        (f) => f.key === "OutageReasonTypeId"
      );

      return (
        <TextFilter
          columnKey="OutageReasonTypeId"
          value={(existingFilter?.value as string) ?? ""}
          filterType={existingFilter?.filterType ?? "equals"}
          onFilterChange={onFilterChange ?? noop}
        />
      );
    },
  },
  {
    header: "Kesinti Sebebi",
    accessorKey: "OutageCauseTypeId",
    size: 150,
    filterComponent: () => {
      const existingFilter = appliedFilters.find(
        (f) => f.key === "OutageCauseTypeId"
      );

      return (
        <TextFilter
          columnKey="OutageCauseTypeId"
          value={(existingFilter?.value as string) ?? ""}
          filterType={existingFilter?.filterType ?? "equals"}
          onFilterChange={onFilterChange ?? noop}
        />
      );
    },
  },
  {
    header: "CBS ID",
    accessorKey: "gisId",
    size: 200,
    filterComponent: () => {
      const existingFilter = appliedFilters.find((f) => f.key === "gisId");

      return (
        <TextFilter
          columnKey="gisId"
          value={(existingFilter?.value as string) ?? ""}
          filterType={existingFilter?.filterType ?? "equals"}
          onFilterChange={onFilterChange ?? noop}
        />
      );
    },
  },
  {
    header: "Oluşturulma Tarihi",
    accessorKey: "createdAt",
    size: 250,
    cell: ({ getValue }: any) => {
      const raw = getValue();
      return raw && Number(raw.slice(0, 4)) >= 2000 ? dateFormater(raw) : "-";
    },
    filterComponent: () => {
      const filter = appliedFilters.find(
        (f) => f.key === "createdAt" && f.filterType === "between"
      );

      const value = (filter?.value ?? { start: "", end: "" }) as {
        start?: string;
        end?: string;
      };

      return (
        <DateRangeFilter
          onFilterChange={onFilterChange ?? noop}
          value={value}
          type={"createdAt"}
        />
      );
    },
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
    filterComponent: () => {
      const filter = appliedFilters.find(
        (f) => f.key === "updatedAt" && f.filterType === "between"
      );

      const value = (filter?.value ?? { start: "", end: "" }) as {
        start?: string;
        end?: string;
      };

      return (
        <DateRangeFilter
          onFilterChange={onFilterChange ?? noop}
          value={value}
          type={"updatedAt"}
        />
      );
    },
  },
  {
    header: "Etkilenen Müşteri Sayısı",
    accessorKey: "totalAffectedSubscribers", // Numeric Input
    size: 200,
    sortType: "numeric",
    filterComponent: () => {
      const existingFilter = appliedFilters.find(
        (f) => f.key === "totalAffectedSubscribers"
      );

      return (
        <TextFilter
          columnKey="totalAffectedSubscribers"
          value={(existingFilter?.value as string) ?? ""}
          filterType={existingFilter?.filterType ?? "equals"}
          onFilterChange={onFilterChange ?? noop}
        />
      );
    },
  },
  {
    header: "Kaynak Kodu",
    accessorKey: "source", // Dropdown
    size: 250,
    cell: ({ row }: any) => {
      const source = OutageSourceTypes[row.original.source];
      return (
        <>{source ? t(`Enum.${source}`, { defaultValue: source }) : "-"}</>
      );
    },
    filterComponent: () => {
      const existingFilter = appliedFilters.find((f) => f.key === "source");

      return (
        <TextFilter
          columnKey="source"
          value={(existingFilter?.value as string) ?? ""}
          filterType={existingFilter?.filterType ?? "equals"}
          onFilterChange={onFilterChange ?? noop}
        />
      );
    },
  },
  {
    header: "İstasyon İsmi",
    accessorKey: "stationName", // Dropdown-ish but unclear source
    size: 150,
    cell: ({ row }: any) => {
      const stationName = row.original.stationName ?? "-";
      const componentName = row.original.componentName ?? "-";
      return `${stationName} / ${componentName}`;
    },
    filterComponent: () => {
      const existingFilter = appliedFilters.find(
        (f) => f.key === "stationName"
      );

      return (
        <TextFilter
          columnKey="stationName"
          value={(existingFilter?.value as string) ?? ""}
          filterType={existingFilter?.filterType ?? "equals"}
          onFilterChange={onFilterChange ?? noop}
        />
      );
    },
  },
  {
    header: "Kesinti Şebeke Unsuru GIS Adı",
    accessorKey: "gisId1", // Text input
    size: 250,
    filterComponent: () => {
      const existingFilter = appliedFilters.find((f) => f.key === "gisId1");

      return (
        <TextFilter
          columnKey="gisId1"
          value={(existingFilter?.value as string) ?? ""}
          filterType={existingFilter?.filterType ?? "equals"}
          onFilterChange={onFilterChange ?? noop}
        />
      );
    },
  },
  {
    header: "Kademe",
    accessorKey: "step", // Text input
    size: 150,
    filterComponent: () => {
      const existingFilter = appliedFilters.find((f) => f.key === "step");

      return (
        <TextFilter
          columnKey="step"
          value={(existingFilter?.value as string) ?? ""}
          filterType={existingFilter?.filterType ?? "equals"}
          onFilterChange={onFilterChange ?? noop}
        />
      );
    },
  },
  {
    header: "Kullanıcı Adı",
    id: "customUserName", // Derived column
    size: 150,
    cell: () => "System",
    filterComponent: () => {
      const existingFilter = appliedFilters.find(
        (f) => f.key === "customUserName"
      );

      return (
        <TextFilter
          columnKey="customUserName"
          value={(existingFilter?.value as string) ?? ""}
          filterType={existingFilter?.filterType ?? "equals"}
          onFilterChange={onFilterChange ?? noop}
        />
      );
    },
  },
  // {
  //   header: "Neden Kodu",
  //   accessorKey: "cause", // Dropdown
  //   size: 150,
  //   cell: ({ row }: any) => {
  //     const cause = OutageCauseTypes[row.original.cause];
  //     return <>{cause ? t(`Enum.${cause}`, { defaultValue: cause }) : "-"}</>;
  //   },
  //   filterComponent: () => {
  //     const existingFilter = appliedFilters.find((f) => f.key === "cause");

  //     return (
  //       <MultiSelectInput
  //         options={enumToOptions(OutageCauseTypes).map((o) => ({
  //           ...o,
  //           displayName: t(`Enum.${o.displayName}`),
  //         }))}
  //         placeholder="Seçiniz"
  //         setValue={(value: any) => onFilterChange?.("cause", "equals", value)}
  //         selected={existingFilter?.value as any}
  //       />
  //     );
  //   },
  // },
  // {
  //   header: "Sebep Kodu",
  //   accessorKey: "reason", // Dropdown
  //   size: 350,
  //   cell: ({ row }: any) => {
  //     const reason = OutageReasonTypes[row.original.reason];
  //     return (
  //       <>{reason ? t(`Enum.${reason}`, { defaultValue: reason }) : "-"}</>
  //     );
  //   },
  //   filterComponent: () => {
  //     const existingFilter = appliedFilters.find((f) => f.key === "reason");

  //     return (
  //       <MultiSelectInput
  //         options={enumToOptions(OutageReasonTypes).map((o) => ({
  //           ...o,
  //           displayName: t(`Enum.${o.displayName}`),
  //         }))}
  //         placeholder="Seçiniz"
  //         setValue={(value: any) => onFilterChange?.("reason", "equals", value)}
  //         selected={existingFilter?.value as any}
  //       />
  //     );
  //   },
  // },
];
