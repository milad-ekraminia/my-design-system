import { dateFormater } from "../format-data";
import {
  NotificationStatus,
  PriorityTypes,
  SourceSystems,
  SubjectTypes,
} from "@/definitions/enum";
import { TableFilter } from "@/types/table-filter";
import {
  DateRangeFilter,
  TextFilter,
} from "@/components/ui/Table/filter-items/filter-items";
import { enumToOptions } from "../enum-converter";
import MultiSelectInput from "@/components/ui/input/multi-select-input/multi-select-input";

const noop = () => {};

export const notificationColumns = (
  handleRowClick: (rowData: number) => void,
  t: any,
  appliedFilters: TableFilter[] = [],
  onFilterChange: (
    key: string,
    filterType: string,
    value: string | number | { start?: string; end?: string }
  ) => void
) => [
  {
    header: "Bildirim Numarası",
    accessorKey: "notificationId",
    size: 180,
    filterComponent: () => {
      const existingFilter = appliedFilters.find(
        (f) => f.key === "notificationId"
      );

      return (
        <TextFilter
          columnKey="notificationId"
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
          <span>{info?.notificationId}</span>
        </button>
      );
    },
  },
  // 3. Kaynak Kodu - Dropdown
  {
    header: "Kaynak Kodu",
    accessorKey: "sourceName",
    cell: ({ row }: any) => {
      const raw = row.original; // your ISO date string
      const sourceKey = SourceSystems[raw?.sourceName]; // e.g., "WFM"
      const translated = sourceKey
        ? t(`Enum.${sourceKey}`, { defaultValue: sourceKey })
        : "-";
      return <>{translated}</>;
    },
    filterComponent: () => {
      const existingFilter = appliedFilters.find((f) => f.key === "sourceName");

      return (
        <MultiSelectInput
          options={enumToOptions(SourceSystems).map((o) => ({
            ...o,
            displayName: t(`Enum.${o.displayName}`),
          }))}
          placeholder="Seçiniz"
          setValue={(value: any) =>
            onFilterChange("sourceName", "equals", value)
          }
          selected={existingFilter?.value as any}
        />
      );
    },
  },

  // 5. Crm Dış Id - Dropdown
  {
    header: "Çağrı Merkezi Numarası",
    size: 200,
    accessorKey: "crmExternalId",
    filterComponent: () => {
      const existingFilter = appliedFilters.find(
        (f) => f.key === "crmExternalId"
      );

      return (
        <TextFilter
          columnKey="crmExternalId"
          value={(existingFilter?.value as string) ?? ""}
          filterType={existingFilter?.filterType ?? "equals"}
          onFilterChange={onFilterChange ?? noop}
        />
      );
    },
  },

  // 8. Kesinti ID - Dropdown
  {
    header: "Kesinti Numarası",
    accessorKey: "outageId",
    filterComponent: () => {
      const existingFilter = appliedFilters.find((f) => f.key === "outageId");

      return (
        <TextFilter
          columnKey="outageId"
          value={(existingFilter?.value as string) ?? ""}
          filterType={existingFilter?.filterType ?? "equals"}
          onFilterChange={onFilterChange ?? noop}
        />
      );
    },
  },

  {
    header: "Bağlantı Durumu",
    accessorKey: "outageStatus",
    cell: ({ row }: any) => {
      const raw = row.original;
      const translated = raw?.outageStatus
        ? t(`Enum.${raw?.outageStatus}`)
        : "-";
      return <>{translated}</>;
    },
    filterComponent: () => {
      const existingFilter = appliedFilters.find(
        (f) => f.key === "outageStatus"
      );

      return (
        <MultiSelectInput
          options={[
            {
              displayName: "Bağlı",
              value: "OutageRelated",
              id: "OutageRelated",
            },
            {
              displayName: "Bağlı Değil",
              value: "NotOutageRelated",
              id: "OutageRelated",
            },
          ]}
          placeholder="Seçiniz"
          setValue={(value: any) =>
            onFilterChange("outageStatus", "equals", value)
          }
          selected={existingFilter?.value as any}
        />
      );
    },
  },
  // 10. Oluşturulma Tarihi - Datepicker
  {
    header: "Oluşturulma Tarihi",
    accessorKey: "createdAt",
    cell: (info: any) => {
      const raw = info.getValue();
      if (!raw) return "-";
      return dateFormater(raw);
    },
    filterComponent: () => {
      const filter = appliedFilters.find(
        (f) => f.key === "createdAt" && f.filterType === "between"
      );

      const value = (filter?.value ?? {}) as { start?: string; end?: string };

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
    header: "Kayıt Tarihi",
    accessorKey: "recordedAt",
    cell: (info: any) => {
      const raw = info.getValue();
      if (!raw) return "-";
      return dateFormater(raw);
    },
    filterComponent: () => {
      const filter = appliedFilters.find(
        (f) => f.key === "recordedAt" && f.filterType === "between"
      );

      const value = (filter?.value ?? {}) as { start?: string; end?: string };

      return (
        <DateRangeFilter
          onFilterChange={onFilterChange ?? noop}
          value={value}
          type={"recordedAt"}
        />
      );
    },
  },

  // 12. Şehir - Dropdown
  {
    header: "Şehir",
    accessorKey: "city",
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
  // 1. İlçe - Dropdown
  {
    header: "İlçe",
    accessorKey: "district",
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
  // 2. Mahalle/Semt - Input
  {
    header: "Mahalle",
    accessorKey: "neighborhood",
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

  // 6. Tesisat Id - Input
  {
    header: "Tesisat Numarası",
    accessorKey: "facilityId",
    filterComponent: () => {
      const existingFilter = appliedFilters.find((f) => f.key === "facilityId");

      return (
        <TextFilter
          columnKey="facilityId"
          value={(existingFilter?.value as string) ?? ""}
          filterType={existingFilter?.filterType ?? "equals"}
          onFilterChange={onFilterChange ?? noop}
        />
      );
    },
  },
  // 7. Trafo Tesisat Numarası (OSOS) - Input
  {
    header: "Trafo Tesisat Numarası (OSOS)",
    accessorKey: "transformerFacilityId",
    size: 250,
    filterComponent: () => {
      const existingFilter = appliedFilters.find(
        (f) => f.key === "transformerFacilityId"
      );

      return (
        <TextFilter
          columnKey="transformerFacilityId"
          value={(existingFilter?.value as string) ?? ""}
          filterType={existingFilter?.filterType ?? "equals"}
          onFilterChange={onFilterChange ?? noop}
        />
      );
    },
  },

  // 9. Bildirim Konu Kodu - Dropdown
  {
    header: "Bildirim Konu Kodu",
    accessorKey: "subjectCode",
    cell: ({ row }: any) => {
      const raw = row.original; // your ISO date string
      const subjectCode = SubjectTypes[raw?.subjectCode]; // e.g., "WFM"
      const translated = subjectCode
        ? t(`Enum.${subjectCode}`, { defaultValue: subjectCode })
        : "-";
      return <>{translated}</>;
    },
    filterComponent: () => {
      const existingFilter = appliedFilters.find(
        (f) => f.key === "subjectCode"
      );

      return (
        <MultiSelectInput
          options={enumToOptions(SubjectTypes).map((o) => ({
            ...o,
            displayName: t(`Enum.${o.displayName}`),
          }))}
          placeholder="Seçiniz"
          setValue={(value: any) =>
            onFilterChange("subjectCode", "equals", value)
          }
          selected={existingFilter?.value as any}
        />
      );
    },
  },
  // 10. Durum Kodu - Dropdown
  {
    header: "Durum Kodu",
    accessorKey: "statusCode",
    cell: ({ row }: any) => {
      const raw = row.original; // your ISO date string
      const outageStatus = NotificationStatus[raw?.statusCode]; // e.g., "WFM"
      const translated = outageStatus
        ? t(`Enum.${outageStatus}`, { defaultValue: outageStatus })
        : "-";
      return <>{translated}</>;
    },
    filterComponent: () => {
      const existingFilter = appliedFilters.find((f) => f.key === "statusCode");

      return (
        <MultiSelectInput
          options={enumToOptions(NotificationStatus).map((o) => ({
            ...o,
            displayName: t(`Enum.${o.displayName}`),
          }))}
          placeholder="Seçiniz"
          setValue={(value: any) =>
            onFilterChange("statusCode", "equals", value)
          }
          selected={existingFilter?.value as any}
        />
      );
    },
  },

  // 12. Öncelik - Dropdown
  {
    header: "Öncelik",
    accessorKey: "priority",
    cell: ({ row }: any) => {
      const raw = row.original; // your ISO date string
      const priority = PriorityTypes[raw?.priority]; // e.g., "WFM"
      const translated = priority
        ? t(`Enum.${priority}`, { defaultValue: priority })
        : "-";
      return <>{translated}</>;
    },
    filterComponent: () => {
      const existingFilter = appliedFilters.find((f) => f.key === "priority");

      return (
        <MultiSelectInput
          options={enumToOptions(PriorityTypes).map((o) => ({
            ...o,
            displayName: t(`Enum.${o.displayName}`),
          }))}
          placeholder="Seçiniz"
          setValue={(value: any) => onFilterChange("priority", "equals", value)}
          selected={existingFilter?.value as any}
        />
      );
    },
  },
  // 14. Şebeke Unsuru Id - Input
  {
    header: "Şebeke Unsuru Numarası",
    accessorKey: "outageNetworkGisId",
    size: 200,
    filterComponent: () => {
      // Find existing filter for this column
      const existingFilter = appliedFilters.find(
        (f) => f.key === "outageNetworkGisId"
      );

      return (
        <TextFilter
          columnKey="outageNetworkGisId"
          value={(existingFilter?.value as string) ?? ""}
          filterType={existingFilter?.filterType ?? "equals"}
          onFilterChange={onFilterChange ?? noop}
        />
      );
    },
  },
  // 15. Bileşen CBS Id - Input
  {
    header: "Bileşen CBS Numarası",
    accessorKey: "notificationNetworkGisId",
    size: 200,
    filterComponent: () => {
      // Find existing filter for this column
      const existingFilter = appliedFilters.find(
        (f) => f.key === "notificationNetworkGisId"
      );

      return (
        <TextFilter
          columnKey="notificationNetworkGisId"
          value={(existingFilter?.value as string) ?? ""}
          filterType={existingFilter?.filterType ?? "equals"}
          onFilterChange={onFilterChange ?? noop}
        />
      );
    },
  },
  {
    header: "OMP Numarası",
    accessorKey: "ompId",
    filterComponent: () => {
      // Find existing filter for this column
      const existingFilter = appliedFilters.find((f) => f.key === "ompId");

      return (
        <TextFilter
          columnKey="ompId"
          value={(existingFilter?.value as string) ?? ""}
          filterType={existingFilter?.filterType ?? "equals"}
          onFilterChange={onFilterChange ?? noop}
        />
      );
    },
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

export const interuptionsNotificationColumn = [
  {
    header: "Değişen Bilgiler",
    accessorKey: "bilgiler",
    flex: "unset",
    size: 220,
  },
  {
    header: "Mevcut Durum",
    accessorKey: "mevcut",
    flex: "unset",
    size: 220,
    cell: (info: any) => {
      const raw = info.getValue();
      if (raw === null || raw === undefined || raw === "") return "-";
      if (typeof raw === "string" && /\d{4}-\d{2}-\d{2}T/.test(raw)) {
        return dateFormater(raw);
      }
      return raw;
    },
  },
  {
    header: "Yeni Durum",
    accessorKey: "yeni",
    flex: "unset",
    size: 220,
    cell: (info: any) => {
      const raw = info.getValue();
      if (raw === null || raw === undefined || raw === "") return "-";
      if (typeof raw === "string" && /\d{4}-\d{2}-\d{2}T/.test(raw)) {
        return dateFormater(raw);
      }
      return raw;
    },
  },
];

export const notificationDetailsData = [
  {
    id: 1,
    title: "Bildirim Numarası",
    value: "24215852",
  },
  {
    id: 2,
    title: "İstasyon ID",
    value: "TCA423",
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
    title: "Birleştiği Kesinti Numarası",
    value: "112345",
  },
  {
    id: 6,
    title: "Kesintinin Kaynağı",
    value: "Dağıtım",
  },
  {
    id: 7,
    title: "Bildirimin Kaynağı",
    value: "SCADA",
  },
];
export const notificationDetailsLocationData = [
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
export const notificationDetailsTableColumn = [
  {
    header: "Tarih",
    accessorKey: "date",
    flex: "unset",
    size: 150,
  },
  {
    header: "Açıklama",
    accessorKey: "explanation",
    flex: "unset",
    size: 100,
  },
  {
    header: "Kullanıcı",
    accessorKey: "user",
    flex: "unset",
    size: 100,
  },
];
export const notificationDetailsTableData = [
  {
    id: 1,
    date: "2024-10-22 14:00:00",
    explanation: "Kesinti oluşturuldu",
    user: "Otomatik",
  },
  {
    id: 2,
    date: "2024-10-22 14:00:00",
    explanation: "Kesinti oluşturuldu",
    user: "Otomatik",
  },
  {
    id: 3,
    date: "2024-10-22 14:00:00",
    explanation: "Kesinti oluşturuldu",
    user: "CES",
  },
  {
    id: 4,
    date: "2024-10-22 14:00:00",
    explanation: "WFM’e gönderildi",
    user: "Otomatik",
  },
  {
    id: 5,
    date: "2024-10-22 14:00:00",
    explanation: "Kesinti oluşturuldu",
    user: "CES",
  },
];
export const notificationCancelationData = [
  {
    id: 1,
    outageNumber: "24215852",
    notificationNumber: "56525583",
    province: "Diyarbakır",
    district: "Kayapınar",
    neighbourhood: "Peyas",
    streetType: "Sokak",
    startDate: "2024-10-22 18:00 ",
    source: "Kaynak",
    cbsId: "12345",
  },
  {
    id: 2,
    outageNumber: "24215852",
    notificationNumber: "56525583",
    province: "Diyarbakır",
    district: "Kayapınar",
    neighbourhood: "Peyas",
    streetType: "Sokak",
    startDate: "2024-10-22 18:00 ",
    source: "Kaynak",
    cbsId: "12345",
  },
  {
    id: 3,
    outageNumber: "24215852",
    notificationNumber: "56525583",
    province: "Diyarbakır",
    district: "Kayapınar",
    neighbourhood: "Peyas",
    streetType: "Sokak",
    startDate: "2024-10-22 18:00 ",
    source: "Kaynak",
    cbsId: "12345",
  },
  {
    id: 4,
    outageNumber: "24215852",
    notificationNumber: "56525583",
    province: "Diyarbakır",
    district: "Kayapınar",
    neighbourhood: "Peyas",
    streetType: "Sokak",
    startDate: "2024-10-22 18:00 ",
    source: "Kaynak",
    cbsId: "12345",
  },
];
export const notificationCancelationColumn = [
  {
    header: "Kesinti Numarası",
    accessorKey: "outageNumber",
    flex: "unset",
    size: 150,
  },
  {
    header: "Bildirim Numarası",
    accessorKey: "notificationNumber",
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
    header: "Başlangıç Tarihi",
    accessorKey: "startDate",
    flex: "unset",
    size: 200,
  },
  {
    header: "Bildirimin Kaynağı",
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
export const cancelationReasonsOptions = [
  {
    displayName: "Bildirimleri Açığa Çıkar",
    value: 1,
    id: 1,
  },
  {
    displayName: "Bildirimleri İptal Et",
    value: 2,
    id: 2,
  },
];
export const notificationForward = [
  {
    title: "İl",
    value: "Diyarbakır",
  },
  { title: "İlçe", value: "Sur" },
];
