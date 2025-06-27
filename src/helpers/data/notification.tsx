import DateInput from "@/components/ui/input/date-input/date-input";
import { Input } from "@/components/ui/input/Input";
import SelectInput from "@/components/ui/input/select-input/select-input";
import { dateFormater } from "../format-data";
import {
  OutageStatusTypes,
  PriorityTypes,
  SourceSystems,
  SubjectTypes,
} from "@/definitions/enum";
const defaultDropdownOptions = [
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

export const notificationColumns = (
  handleRowClick: (rowData: number) => void,
  t: any
) => [
  // 2. Bildirim ID - Dropdown
  {
    header: "Bildirim ID",
    accessorKey: "notificationID",
    filterComponent: (onFilterChange: (value: string | number) => void) => (
      <div className="table-header-filter-content">
        <SelectInput
          placeholder="Eşittir"
          options={defaultDropdownOptions}
          setValue={(value: number) => onFilterChange(value)}
        />
      </div>
    ),
    // cell: ({ getValue }: any) => (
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
          <span>{info?.notificationID}</span>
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
    filterComponent: (onFilterChange: (value: string | number) => void) => (
      <div className="table-header-filter-content">
        <SelectInput
          placeholder="Eşittir"
          options={defaultDropdownOptions}
          setValue={(value: number) => onFilterChange(value)}
        />
      </div>
    ),
  },

  // 5. Crm Dış Id - Dropdown
  {
    header: "Crm Dış Id",
    accessorKey: "crmExternalId",
    filterComponent: (onFilterChange: (value: string | number) => void) => (
      <div className="table-header-filter-content">
        <SelectInput
          placeholder="Eşittir"
          options={defaultDropdownOptions}
          setValue={(value: number) => onFilterChange(value)}
        />
      </div>
    ),
  },

  // 8. Kesinti ID - Dropdown
  {
    header: "Kesinti ID",
    accessorKey: "outageID",
    filterComponent: (onFilterChange: (value: string | number) => void) => (
      <div className="table-header-filter-content">
        <SelectInput
          placeholder="Eşittir"
          options={defaultDropdownOptions}
          setValue={(value: number) => onFilterChange(value)}
        />
      </div>
    ),
  },
  // 9. Bağlantı Durumu - Datepicker
  {
    header: "Bağlantı Durumu",
    accessorKey: "outageStatus",
    cell: ({ row }: any) => {
      const raw = row.original; // your ISO date string
      // const value = t(NotificationStatus[raw?.outageStatus]);
      return <>{t(raw?.outageStatus ?? "-") ?? "-"}</>;
    },
    filterComponent: (onFilterChange: (value: string | number) => void) => (
      <div className="table-header-filter-content">
        <DateInput
          placeHolder="Tarih seçiniz"
          onChange={(e) => onFilterChange(e.target.value)}
        />
      </div>
    ),
  },
  // 10. Oluşturulma Tarihi - Datepicker
  {
    header: "Oluşturulma Tarihi",
    accessorKey: "createdAt",
    cell: (info: any) => {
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
          placeHolder="Tarih seçiniz"
          onChange={(e) => onFilterChange(e.target.value)}
        />
      </div>
    ),
  },

  // 12. Şehir - Dropdown
  {
    header: "Şehir",
    accessorKey: "city",
    filterComponent: (onFilterChange: (value: string | number) => void) => (
      <div className="table-header-filter-content">
        <SelectInput
          placeholder="Eşittir"
          options={defaultDropdownOptions}
          setValue={(value: number) => onFilterChange(value)}
        />
      </div>
    ),
  },
  // 1. İlçe - Dropdown
  {
    header: "İlçe",
    accessorKey: "district",
    filterComponent: (onFilterChange: (value: string | number) => void) => (
      <div className="table-header-filter-content">
        <SelectInput
          placeholder="Eşittir"
          options={defaultDropdownOptions}
          setValue={(value: number) => onFilterChange(value)}
        />
      </div>
    ),
  },
  // 2. Mahalle/Semt - Input
  {
    header: "Mahalle/Semt",
    accessorKey: "neighborhood",
    filterComponent: (onFilterChange: (value: string | number) => void) => (
      <div className="table-header-filter-content">
        <Input
          placeholder="Değeri giriniz"
          onChange={(e) => onFilterChange(e.target.value)}
        />
      </div>
    ),
  },
  // 3. Cadde/Sokak - Input
  {
    header: "Cadde/Sokak",
    accessorKey: "street",
    filterComponent: (onFilterChange: (value: string | number) => void) => (
      <div className="table-header-filter-content">
        <Input
          placeholder="Değeri giriniz"
          onChange={(e) => onFilterChange(e.target.value)}
        />
      </div>
    ),
  },

  // 6. Tesisat Id - Input
  {
    header: "Tesisat Id",
    accessorKey: "facilityId",
    filterComponent: (onFilterChange: (value: string | number) => void) => (
      <div className="table-header-filter-content">
        <Input
          placeholder="Değeri giriniz"
          onChange={(e) => onFilterChange(e.target.value)}
        />
      </div>
    ),
  },
  // 7. Trafo Tesisat Numarası (OSOS) - Input
  {
    header: "Trafo Tesisat Numarası (OSOS)",
    accessorKey: "transformerFacilityId",
    size: 250,
    filterComponent: (onFilterChange: (value: string | number) => void) => (
      <div className="table-header-filter-content">
        <Input
          placeholder="Değeri giriniz"
          onChange={(e) => onFilterChange(e.target.value)}
        />
      </div>
    ),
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
    filterComponent: (onFilterChange: (value: string | number) => void) => (
      <div className="table-header-filter-content">
        <SelectInput
          placeholder="Eşittir"
          options={defaultDropdownOptions}
          setValue={(value: number) => onFilterChange(value)}
        />
      </div>
    ),
  },
  // 10. Durum Kodu - Dropdown
  {
    header: "Durum Kodu",
    accessorKey: "statusCode",
    cell: ({ row }: any) => {
      const raw = row.original; // your ISO date string
      const outageStatus = OutageStatusTypes[raw?.statusCode]; // e.g., "WFM"
      console.log("🚀 ~ outageStatus:", outageStatus)
      const translated = outageStatus
        ? t(`Enum.${outageStatus}`, { defaultValue: outageStatus })
        : "-";
      return <>{translated}</>;
    },
    filterComponent: (onFilterChange: (value: string | number) => void) => (
      <div className="table-header-filter-content">
        <SelectInput
          placeholder="Eşittir"
          options={defaultDropdownOptions}
          setValue={(value: number) => onFilterChange(value)}
        />
      </div>
    ),
  },

  // 12. Öncelik - Dropdown
  {
    header: "Öncelik",
    accessorKey: "priority",
    cell: ({ row }: any) => {
      const raw = row.original; // your ISO date string
      const priority = PriorityTypes[raw?.priority]; // e.g., "WFM"
      console.log("🚀 ~ priority:", priority)
      const translated = priority
        ? t(`Enum.${priority}`, { defaultValue: priority })
        : "-";
      return <>{translated}</>;
    },
    filterComponent: (onFilterChange: (value: string | number) => void) => (
      <div className="table-header-filter-content">
        <SelectInput
          placeholder="Eşittir"
          options={defaultDropdownOptions}
          setValue={(value: number) => onFilterChange(value)}
        />
      </div>
    ),
  },
  // 13. Kayıt Tarihi - Datepicker
  {
    header: "Kayıt Tarihi",
    accessorKey: "recordedAt",
    cell: (info: any) => {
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
          placeHolder="Tarih seçiniz"
          onChange={(e) => onFilterChange(e.target.value)}
        />
      </div>
    ),
  },
  // 14. Şebeke Unsuru Id - Input
  {
    header: "Şebeke Unsuru Id",
    accessorKey: "outageNetworkGisId",
    filterComponent: (onFilterChange: (value: string | number) => void) => (
      <div className="table-header-filter-content">
        <Input
          placeholder="Değeri giriniz"
          onChange={(e) => onFilterChange(e.target.value)}
        />
      </div>
    ),
  },
  // 15. Bileşen CBS Id - Input
  {
    header: "Bileşen CBS Id",
    accessorKey: "notificationNetworkGisId",
    filterComponent: (onFilterChange: (value: string | number) => void) => (
      <div className="table-header-filter-content">
        <Input
          placeholder="Değeri giriniz"
          onChange={(e) => onFilterChange(e.target.value)}
        />
      </div>
    ),
  },
  {
    header: "OMP ID",
    accessorKey: "ompId",
    size: 300,
    filterComponent: (onFilterChange: (value: string | number) => void) => (
      <div className="table-header-filter-content">
        <Input
          placeholder="Değeri giriniz"
          onChange={(e) => onFilterChange(e.target.value)}
        />
      </div>
    ),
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
      if (!raw) return "-";

      const year = Number(raw.slice(0, 4));
      if (year < 2000) return "-";

      return dateFormater(raw);
    },
  },
  {
    header: "Yeni Durum",
    accessorKey: "yeni",
    flex: "unset",
    size: 220,
    cell: (info: any) => {
      const raw = info.getValue();
      if (!raw) return "-";

      const year = Number(raw.slice(0, 4));
      if (year < 2000) return "-";

      return dateFormater(raw);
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
    header: "Cadde/Sokak",
    accessorKey: "streetType",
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
