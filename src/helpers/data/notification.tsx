import DateInput from "@/components/ui/input/date-input/date-input";
import { Input } from "@/components/ui/input/Input";
import SelectInput from "@/components/ui/input/select-input/select-input";
import { getTodayDate } from "../get-today-date";
const todayDate = getTodayDate();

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
export const notificationData = [
  {
    id: 1,
    notificationNumber: "56525583",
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
    notificationNumber: "56525583",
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
    notificationNumber: "56525583",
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
    notificationNumber: "56525583",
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
    notificationNumber: "56525583",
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
    notificationNumber: "56525583",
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
    notificationNumber: "56525583",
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
    notificationNumber: "56525583",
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
export const notificationColumns = [
  {
    header: "Bildirim Numarası",
    accessorKey: "notificationNumber",
    flex: "unset",
    size: 170,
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
        <DateInput
          value={todayDate}
          onChange={(e) => onFilterChange(e.target.value)}
        />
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
        <DateInput
          value={todayDate}
          onChange={(e) => onFilterChange(e.target.value)}
        />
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
export const interuptionsNotificationData = [
  {
    id: 1,
    bilgiler: "Kesinti Durumu",
    mevcut: "Başladı",
    yeni: "İptal Edildi",
  },
  {
    id: 2,
    bilgiler: "Kesinti Başlangıc Tarihi ",
    mevcut: "2024-10-22 18:00 ",
    yeni: "2024-10-22 18:00",
  },
  {
    id: 3,
    bilgiler: "Kesinti Bitiş Tarihi ",
    mevcut: "2024-10-22 18:00 ",
    yeni: "2024-10-22 18:00",
  },
  {
    id: 3,
    bilgiler: "Kesintinin kaynağı ",
    mevcut: "OSOS ",
    yeni: "OSOS",
  },
];
export const interuptionsNotificationColumn = [
  {
    header: "Değişen Bilgiler",
    accessorKey: "bilgiler",
    flex: "unset",
    size: 100,
  },
  {
    header: "Mevcut Durum",
    accessorKey: "mevcut",
    flex: "unset",
    size: 100,
  },
  {
    header: "Yeni Durum",
    accessorKey: "yeni",
    flex: "unset",
    size: 100,
  },
];
export const notificationDetailsData = [
  {
    id: 1,
    title: "Kesinti Numarası",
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
  },
  {
    id: 2,
    outageNumber: "24215852",
    notificationNumber: "56525583",
    province: "Diyarbakır",
    district: "Kayapınar",
    neighbourhood: "Peyas",
  },
  {
    id: 3,
    outageNumber: "24215852",
    notificationNumber: "56525583",
    province: "Diyarbakır",
    district: "Kayapınar",
    neighbourhood: "Peyas",
  },
  {
    id: 4,
    outageNumber: "24215852",
    notificationNumber: "56525583",
    province: "Diyarbakır",
    district: "Kayapınar",
    neighbourhood: "Peyas",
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
];
export const cancelationReasonsOptions = [
  {
    displayName: "Asılsız İhbar",
    value: 1,
    id: 1,
  },
  {
    displayName: "Hatalı Bildirim",
    value: 2,
    id: 2,
  },
  {
    displayName: "Diğer",
    value: 3,
    id: 3,
  },
];
export const notificationForward = [
  {
    title: "İl",
    value: "Diyarbakır",
  },
  { title: "İlçe", value: "Sur" },
];
