import { BrokenCheckSvg } from "@/assets/icons/broken-check-svg";
import { PdfFileSvg } from "@/assets/icons/pdf-file-svg";
import { TrashSvg } from "@/assets/icons/trash-svg";
import DateInput from "@/components/ui/input/date-input/date-input";
import { Input } from "@/components/ui/input/Input";
import SelectInput from "@/components/ui/input/select-input/select-input";
import { getTodayDate } from "../get-today-date";

const todayDate = getTodayDate();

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
    size: 200,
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
  },
  {
    id: 2,
    kesintiNumarası: "56525583",
    province: "Diyarbakır",
    district: "Sur",
    neighbourhood: "Diyarbakır",
  },
  {
    id: 3,
    kesintiNumarası: "56525583",
    province: "Diyarbakır",
    district: "Sur",
    neighbourhood: "Diyarbakır",
  },
  {
    id: 4,
    kesintiNumarası: "56525583",
    province: "Diyarbakır",
    district: "Sur",
    neighbourhood: "Diyarbakır",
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
    title: "KADEMELER LİSTESİ",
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
    size: 150,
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
    { displayName: "Bildirimsiz", value: 3, id: 3 },
    { displayName: "Bildirimsiz", value: 4, id: 4 },
    { displayName: "Bildirimsiz", value: 4, id: 4 },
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
    { displayName: "SDK", value: 3, id: 3 },
    { displayName: "Bina", value: 3, id: 3 },
    { displayName: "Tesisat", value: 3, id: 3 },
  ],
};
