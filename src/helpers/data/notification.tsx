import DateInput from "@/components/ui/input/date-input/date-input";
import { Input } from "@/components/ui/input/Input";
import SelectInput from "@/components/ui/input/select-input/select-input";
// import { getTodayDate } from "../get-today-date";
import { TextArea } from "@/components/ui/input/textarea/textarea";
// const todayDate = getTodayDate();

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
export const notificationData = [
  {
    id: 1, // Internal ID if needed
    Key: "L001", // Label
    NotificationId: "56525583", // Bildirim ID
    SourceCode: "SC001", // Kaynak Kodu
    SubSourceCode: "SUB001", // Alt Kaynak Kodu
    CrmExternalId: "CRM001", // Crm Dış Id
    TypeCode: "TC001", // Tip Kodu
    OutageGuidStatus: "GUID_ACTIVE", // Kesinti Guid Durumu
    OutageId: "O123456", // Kesinti ID
    ConnectionStatus: "Connected", // Bağlantı Durumu
    CreationDateTime: "2024-10-22 13:00", // Oluşturulma Tarihi
    EndDateTime: "2024-10-22 18:00", // Bitiş Tarihi
    City: "Şırnak", // Şehir
    District: "Uludere", // İlçe
    Neighborhood: "Aktepe", // Mahalle/Semt
    Street: "Sumbül Sk", // Cadde/Sokak
    AddressDescription: "123 Sumbül Sk, Uludere, Şırnak", // Adres Tanımı
    WfmExternalId: "WFM12345", // Wfm Dış Id
    InstallationId: "5678901234", // Tesisat Id
    TransformerInstallationNo: "Transformer123", // Trafo Tesisat Numarası (OSOS)
    CrmDescription: "CRM description", // Crm Tanımı
    NotificationSubjectCode: "NSC001", // Bildirim Konu Kodu
    StatusTypeId: "ST01", // Durum Kodu
    NotificationResolutionCode: "NRC001", // Bildirim Çözüm Kodu
    Priority: "High", // Öncelik
    RegistrationDateTime: "2024-10-22 12:45", // Kayıt Tarihi
    NetworkElementId: "NE001", // Şebeke Unsuru Id
    ComponentCbsId: "CBS001", // Bileşen CBS Id
    Coordinates: "39.123,41.456", // Koordinat
    CrmInfo: "Sample CRM info", // Crm Bilgisi
    Description: "Sample notification description", // Tanım
    NotificationGisName: "GIS Name 1", // Bildirim Şebeke Unsuru GIS Adı
    OutageGisName: "Outage GIS Name 1", // Kesinti Şebeke Unsuru GIS Adı
    OrganizationalUnitId: "OU001", // Organizasyonel Birim Id
    DisconnectionStatus: "Disconnected", // Kesintiden Ayrılma Durumu
    NotificationSource: "Source A", // Bildirimin Kaynağı
    OmpId: "OMP001", // OMP ID
  },
  {
    id: 2, // Internal ID if needed
    Key: "L001", // Label
    NotificationId: "56525583", // Bildirim ID
    SourceCode: "SC001", // Kaynak Kodu
    SubSourceCode: "SUB001", // Alt Kaynak Kodu
    CrmExternalId: "CRM001", // Crm Dış Id
    TypeCode: "TC001", // Tip Kodu
    OutageGuidStatus: "GUID_ACTIVE", // Kesinti Guid Durumu
    OutageId: "O123456", // Kesinti ID
    ConnectionStatus: "Connected", // Bağlantı Durumu
    CreationDateTime: "2024-10-22 13:00", // Oluşturulma Tarihi
    EndDateTime: "2024-10-22 18:00", // Bitiş Tarihi
    City: "Şırnak", // Şehir
    District: "Uludere", // İlçe
    Neighborhood: "Aktepe", // Mahalle/Semt
    Street: "Sumbül Sk", // Cadde/Sokak
    AddressDescription: "123 Sumbül Sk, Uludere, Şırnak", // Adres Tanımı
    WfmExternalId: "WFM12345", // Wfm Dış Id
    InstallationId: "5678901234", // Tesisat Id
    TransformerInstallationNo: "Transformer123", // Trafo Tesisat Numarası (OSOS)
    CrmDescription: "CRM description", // Crm Tanımı
    NotificationSubjectCode: "NSC001", // Bildirim Konu Kodu
    StatusTypeId: "ST01", // Durum Kodu
    NotificationResolutionCode: "NRC001", // Bildirim Çözüm Kodu
    Priority: "High", // Öncelik
    RegistrationDateTime: "2024-10-22 12:45", // Kayıt Tarihi
    NetworkElementId: "NE001", // Şebeke Unsuru Id
    ComponentCbsId: "CBS001", // Bileşen CBS Id
    Coordinates: "39.123,41.456", // Koordinat
    CrmInfo: "Sample CRM info", // Crm Bilgisi
    Description: "Sample notification description", // Tanım
    NotificationGisName: "GIS Name 1", // Bildirim Şebeke Unsuru GIS Adı
    OutageGisName: "Outage GIS Name 1", // Kesinti Şebeke Unsuru GIS Adı
    OrganizationalUnitId: "OU001", // Organizasyonel Birim Id
    DisconnectionStatus: "Disconnected", // Kesintiden Ayrılma Durumu
    NotificationSource: "Source A", // Bildirimin Kaynağı
    OmpId: "OMP001", // OMP ID
  },
  {
    id: 3, // Internal ID if needed
    Key: "L001", // Label
    NotificationId: "56525583", // Bildirim ID
    SourceCode: "SC001", // Kaynak Kodu
    SubSourceCode: "SUB001", // Alt Kaynak Kodu
    CrmExternalId: "CRM001", // Crm Dış Id
    TypeCode: "TC001", // Tip Kodu
    OutageGuidStatus: "GUID_ACTIVE", // Kesinti Guid Durumu
    OutageId: "O123456", // Kesinti ID
    ConnectionStatus: "Connected", // Bağlantı Durumu
    CreationDateTime: "2024-10-22 13:00", // Oluşturulma Tarihi
    EndDateTime: "2024-10-22 18:00", // Bitiş Tarihi
    City: "Şırnak", // Şehir
    District: "Uludere", // İlçe
    Neighborhood: "Aktepe", // Mahalle/Semt
    Street: "Sumbül Sk", // Cadde/Sokak
    AddressDescription: "123 Sumbül Sk, Uludere, Şırnak", // Adres Tanımı
    WfmExternalId: "WFM12345", // Wfm Dış Id
    InstallationId: "5678901234", // Tesisat Id
    TransformerInstallationNo: "Transformer123", // Trafo Tesisat Numarası (OSOS)
    CrmDescription: "CRM description", // Crm Tanımı
    NotificationSubjectCode: "NSC001", // Bildirim Konu Kodu
    StatusTypeId: "ST01", // Durum Kodu
    NotificationResolutionCode: "NRC001", // Bildirim Çözüm Kodu
    Priority: "High", // Öncelik
    RegistrationDateTime: "2024-10-22 12:45", // Kayıt Tarihi
    NetworkElementId: "NE001", // Şebeke Unsuru Id
    ComponentCbsId: "CBS001", // Bileşen CBS Id
    Coordinates: "39.123,41.456", // Koordinat
    CrmInfo: "Sample CRM info", // Crm Bilgisi
    Description: "Sample notification description", // Tanım
    NotificationGisName: "GIS Name 1", // Bildirim Şebeke Unsuru GIS Adı
    OutageGisName: "Outage GIS Name 1", // Kesinti Şebeke Unsuru GIS Adı
    OrganizationalUnitId: "OU001", // Organizasyonel Birim Id
    DisconnectionStatus: "Disconnected", // Kesintiden Ayrılma Durumu
    NotificationSource: "Source A", // Bildirimin Kaynağı
    OmpId: "OMP001", // OMP ID
  },
  {
    id: 4, // Internal ID if needed
    Key: "L001", // Label
    NotificationId: "56525583", // Bildirim ID
    SourceCode: "SC001", // Kaynak Kodu
    SubSourceCode: "SUB001", // Alt Kaynak Kodu
    CrmExternalId: "CRM001", // Crm Dış Id
    TypeCode: "TC001", // Tip Kodu
    OutageGuidStatus: "GUID_ACTIVE", // Kesinti Guid Durumu
    OutageId: "O123456", // Kesinti ID
    ConnectionStatus: "Connected", // Bağlantı Durumu
    CreationDateTime: "2024-10-22 13:00", // Oluşturulma Tarihi
    EndDateTime: "2024-10-22 18:00", // Bitiş Tarihi
    City: "Şırnak", // Şehir
    District: "Uludere", // İlçe
    Neighborhood: "Aktepe", // Mahalle/Semt
    Street: "Sumbül Sk", // Cadde/Sokak
    AddressDescription: "123 Sumbül Sk, Uludere, Şırnak", // Adres Tanımı
    WfmExternalId: "WFM12345", // Wfm Dış Id
    InstallationId: "5678901234", // Tesisat Id
    TransformerInstallationNo: "Transformer123", // Trafo Tesisat Numarası (OSOS)
    CrmDescription: "CRM description", // Crm Tanımı
    NotificationSubjectCode: "NSC001", // Bildirim Konu Kodu
    StatusTypeId: "ST01", // Durum Kodu
    NotificationResolutionCode: "NRC001", // Bildirim Çözüm Kodu
    Priority: "High", // Öncelik
    RegistrationDateTime: "2024-10-22 12:45", // Kayıt Tarihi
    NetworkElementId: "NE001", // Şebeke Unsuru Id
    ComponentCbsId: "CBS001", // Bileşen CBS Id
    Coordinates: "39.123,41.456", // Koordinat
    CrmInfo: "Sample CRM info", // Crm Bilgisi
    Description: "Sample notification description", // Tanım
    NotificationGisName: "GIS Name 1", // Bildirim Şebeke Unsuru GIS Adı
    OutageGisName: "Outage GIS Name 1", // Kesinti Şebeke Unsuru GIS Adı
    OrganizationalUnitId: "OU001", // Organizasyonel Birim Id
    DisconnectionStatus: "Disconnected", // Kesintiden Ayrılma Durumu
    NotificationSource: "Source A", // Bildirimin Kaynağı
    OmpId: "OMP001", // OMP ID
  },
  {
    id: 5, // Internal ID if needed
    Key: "L001", // Label
    NotificationId: "56525583", // Bildirim ID
    SourceCode: "SC001", // Kaynak Kodu
    SubSourceCode: "SUB001", // Alt Kaynak Kodu
    CrmExternalId: "CRM001", // Crm Dış Id
    TypeCode: "TC001", // Tip Kodu
    OutageGuidStatus: "GUID_ACTIVE", // Kesinti Guid Durumu
    OutageId: "O123456", // Kesinti ID
    ConnectionStatus: "Connected", // Bağlantı Durumu
    CreationDateTime: "2024-10-22 13:00", // Oluşturulma Tarihi
    EndDateTime: "2024-10-22 18:00", // Bitiş Tarihi
    City: "Şırnak", // Şehir
    District: "Uludere", // İlçe
    Neighborhood: "Aktepe", // Mahalle/Semt
    Street: "Sumbül Sk", // Cadde/Sokak
    AddressDescription: "123 Sumbül Sk, Uludere, Şırnak", // Adres Tanımı
    WfmExternalId: "WFM12345", // Wfm Dış Id
    InstallationId: "5678901234", // Tesisat Id
    TransformerInstallationNo: "Transformer123", // Trafo Tesisat Numarası (OSOS)
    CrmDescription: "CRM description", // Crm Tanımı
    NotificationSubjectCode: "NSC001", // Bildirim Konu Kodu
    StatusTypeId: "ST01", // Durum Kodu
    NotificationResolutionCode: "NRC001", // Bildirim Çözüm Kodu
    Priority: "High", // Öncelik
    RegistrationDateTime: "2024-10-22 12:45", // Kayıt Tarihi
    NetworkElementId: "NE001", // Şebeke Unsuru Id
    ComponentCbsId: "CBS001", // Bileşen CBS Id
    Coordinates: "39.123,41.456", // Koordinat
    CrmInfo: "Sample CRM info", // Crm Bilgisi
    Description: "Sample notification description", // Tanım
    NotificationGisName: "GIS Name 1", // Bildirim Şebeke Unsuru GIS Adı
    OutageGisName: "Outage GIS Name 1", // Kesinti Şebeke Unsuru GIS Adı
    OrganizationalUnitId: "OU001", // Organizasyonel Birim Id
    DisconnectionStatus: "Disconnected", // Kesintiden Ayrılma Durumu
    NotificationSource: "Source A", // Bildirimin Kaynağı
    OmpId: "OMP001", // OMP ID
  },
  {
    id: 6, // Internal ID if needed
    Key: "L001", // Label
    NotificationId: "56525583", // Bildirim ID
    SourceCode: "SC001", // Kaynak Kodu
    SubSourceCode: "SUB001", // Alt Kaynak Kodu
    CrmExternalId: "CRM001", // Crm Dış Id
    TypeCode: "TC001", // Tip Kodu
    OutageGuidStatus: "GUID_ACTIVE", // Kesinti Guid Durumu
    OutageId: "O123456", // Kesinti ID
    ConnectionStatus: "Connected", // Bağlantı Durumu
    CreationDateTime: "2024-10-22 13:00", // Oluşturulma Tarihi
    EndDateTime: "2024-10-22 18:00", // Bitiş Tarihi
    City: "Şırnak", // Şehir
    District: "Uludere", // İlçe
    Neighborhood: "Aktepe", // Mahalle/Semt
    Street: "Sumbül Sk", // Cadde/Sokak
    AddressDescription: "123 Sumbül Sk, Uludere, Şırnak", // Adres Tanımı
    WfmExternalId: "WFM12345", // Wfm Dış Id
    InstallationId: "5678901234", // Tesisat Id
    TransformerInstallationNo: "Transformer123", // Trafo Tesisat Numarası (OSOS)
    CrmDescription: "CRM description", // Crm Tanımı
    NotificationSubjectCode: "NSC001", // Bildirim Konu Kodu
    StatusTypeId: "ST01", // Durum Kodu
    NotificationResolutionCode: "NRC001", // Bildirim Çözüm Kodu
    Priority: "High", // Öncelik
    RegistrationDateTime: "2024-10-22 12:45", // Kayıt Tarihi
    NetworkElementId: "NE001", // Şebeke Unsuru Id
    ComponentCbsId: "CBS001", // Bileşen CBS Id
    Coordinates: "39.123,41.456", // Koordinat
    CrmInfo: "Sample CRM info", // Crm Bilgisi
    Description: "Sample notification description", // Tanım
    NotificationGisName: "GIS Name 1", // Bildirim Şebeke Unsuru GIS Adı
    OutageGisName: "Outage GIS Name 1", // Kesinti Şebeke Unsuru GIS Adı
    OrganizationalUnitId: "OU001", // Organizasyonel Birim Id
    DisconnectionStatus: "Disconnected", // Kesintiden Ayrılma Durumu
    NotificationSource: "Source A", // Bildirimin Kaynağı
    OmpId: "OMP001", // OMP ID
  },
  {
    id: 7, // Internal ID if needed
    Key: "L001", // Label
    NotificationId: "56525583", // Bildirim ID
    SourceCode: "SC001", // Kaynak Kodu
    SubSourceCode: "SUB001", // Alt Kaynak Kodu
    CrmExternalId: "CRM001", // Crm Dış Id
    TypeCode: "TC001", // Tip Kodu
    OutageGuidStatus: "GUID_ACTIVE", // Kesinti Guid Durumu
    OutageId: "O123456", // Kesinti ID
    ConnectionStatus: "Connected", // Bağlantı Durumu
    CreationDateTime: "2024-10-22 13:00", // Oluşturulma Tarihi
    EndDateTime: "2024-10-22 18:00", // Bitiş Tarihi
    City: "Şırnak", // Şehir
    District: "Uludere", // İlçe
    Neighborhood: "Aktepe", // Mahalle/Semt
    Street: "Sumbül Sk", // Cadde/Sokak
    AddressDescription: "123 Sumbül Sk, Uludere, Şırnak", // Adres Tanımı
    WfmExternalId: "WFM12345", // Wfm Dış Id
    InstallationId: "5678901234", // Tesisat Id
    TransformerInstallationNo: "Transformer123", // Trafo Tesisat Numarası (OSOS)
    CrmDescription: "CRM description", // Crm Tanımı
    NotificationSubjectCode: "NSC001", // Bildirim Konu Kodu
    StatusTypeId: "ST01", // Durum Kodu
    NotificationResolutionCode: "NRC001", // Bildirim Çözüm Kodu
    Priority: "High", // Öncelik
    RegistrationDateTime: "2024-10-22 12:45", // Kayıt Tarihi
    NetworkElementId: "NE001", // Şebeke Unsuru Id
    ComponentCbsId: "CBS001", // Bileşen CBS Id
    Coordinates: "39.123,41.456", // Koordinat
    CrmInfo: "Sample CRM info", // Crm Bilgisi
    Description: "Sample notification description", // Tanım
    NotificationGisName: "GIS Name 1", // Bildirim Şebeke Unsuru GIS Adı
    OutageGisName: "Outage GIS Name 1", // Kesinti Şebeke Unsuru GIS Adı
    OrganizationalUnitId: "OU001", // Organizasyonel Birim Id
    DisconnectionStatus: "Disconnected", // Kesintiden Ayrılma Durumu
    NotificationSource: "Source A", // Bildirimin Kaynağı
    OmpId: "OMP001", // OMP ID
  },
  {
    id: 8, // Internal ID if needed
    Key: "L001", // Label
    NotificationId: "56525583", // Bildirim ID
    SourceCode: "SC001", // Kaynak Kodu
    SubSourceCode: "SUB001", // Alt Kaynak Kodu
    CrmExternalId: "CRM001", // Crm Dış Id
    TypeCode: "TC001", // Tip Kodu
    OutageGuidStatus: "GUID_ACTIVE", // Kesinti Guid Durumu
    OutageId: "O123456", // Kesinti ID
    ConnectionStatus: "Connected", // Bağlantı Durumu
    CreationDateTime: "2024-10-22 13:00", // Oluşturulma Tarihi
    EndDateTime: "2024-10-22 18:00", // Bitiş Tarihi
    City: "Şırnak", // Şehir
    District: "Uludere", // İlçe
    Neighborhood: "Aktepe", // Mahalle/Semt
    Street: "Sumbül Sk", // Cadde/Sokak
    AddressDescription: "123 Sumbül Sk, Uludere, Şırnak", // Adres Tanımı
    WfmExternalId: "WFM12345", // Wfm Dış Id
    InstallationId: "5678901234", // Tesisat Id
    TransformerInstallationNo: "Transformer123", // Trafo Tesisat Numarası (OSOS)
    CrmDescription: "CRM description", // Crm Tanımı
    NotificationSubjectCode: "NSC001", // Bildirim Konu Kodu
    StatusTypeId: "ST01", // Durum Kodu
    NotificationResolutionCode: "NRC001", // Bildirim Çözüm Kodu
    Priority: "High", // Öncelik
    RegistrationDateTime: "2024-10-22 12:45", // Kayıt Tarihi
    NetworkElementId: "NE001", // Şebeke Unsuru Id
    ComponentCbsId: "CBS001", // Bileşen CBS Id
    Coordinates: "39.123,41.456", // Koordinat
    CrmInfo: "Sample CRM info", // Crm Bilgisi
    Description: "Sample notification description", // Tanım
    NotificationGisName: "GIS Name 1", // Bildirim Şebeke Unsuru GIS Adı
    OutageGisName: "Outage GIS Name 1", // Kesinti Şebeke Unsuru GIS Adı
    OrganizationalUnitId: "OU001", // Organizasyonel Birim Id
    DisconnectionStatus: "Disconnected", // Kesintiden Ayrılma Durumu
    NotificationSource: "Source A", // Bildirimin Kaynağı
    OmpId: "OMP001", // OMP ID
  },
];

export const notificationColumns = [
  // 2. Bildirim ID - Dropdown
  {
    header: "Bildirim ID",
    accessorKey: "NotificationId",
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
  // 3. Kaynak Kodu - Dropdown
  {
    header: "Kaynak Kodu",
    accessorKey: "SourceCode",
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
  // 4. Alt Kaynak Kodu - Input
  {
    header: "Alt Kaynak Kodu",
    accessorKey: "SubSourceCode",
    filterComponent: (onFilterChange: (value: string | number) => void) => (
      <div className="table-header-filter-content">
        <Input
          placeholder="Değeri giriniz"
          onChange={(e) => onFilterChange(e.target.value)}
        />
      </div>
    ),
  },
  // 5. Crm Dış Id - Dropdown
  {
    header: "Crm Dış Id",
    accessorKey: "CrmExternalId",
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
  // 6. Tip Kodu - Dropdown
  {
    header: "Tip Kodu",
    accessorKey: "TypeCode",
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
  // 7. Kesinti Guid Durumu - Input
  {
    header: "Kesinti Guid Durumu",
    accessorKey: "OutageGuidStatus",
    filterComponent: (onFilterChange: (value: string | number) => void) => (
      <div className="table-header-filter-content">
        <Input
          placeholder="Değeri giriniz"
          onChange={(e) => onFilterChange(e.target.value)}
        />
      </div>
    ),
    size: 200,
  },
  // 8. Kesinti ID - Dropdown
  {
    header: "Kesinti ID",
    accessorKey: "OutageId",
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
    accessorKey: "ConnectionStatus",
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
    accessorKey: "CreationDateTime",
    filterComponent: (onFilterChange: (value: string | number) => void) => (
      <div className="table-header-filter-content">
        <DateInput
          placeHolder="Tarih seçiniz"
          onChange={(e) => onFilterChange(e.target.value)}
        />
      </div>
    ),
  },
  // 11. Bitiş Tarihi - Dropdown
  {
    header: "Bitiş Tarihi",
    accessorKey: "EndDateTime",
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
  // 12. Şehir - Dropdown
  {
    header: "Şehir",
    accessorKey: "City",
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
    accessorKey: "District",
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
    accessorKey: "Neighborhood",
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
    accessorKey: "Street",
    filterComponent: (onFilterChange: (value: string | number) => void) => (
      <div className="table-header-filter-content">
        <Input
          placeholder="Değeri giriniz"
          onChange={(e) => onFilterChange(e.target.value)}
        />
      </div>
    ),
  },
  // 4. Adres Tanımı - Input
  {
    header: "Adres Tanımı",
    accessorKey: "AddressDescription",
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
  // 5. Wfm Dış Id - Input
  {
    header: "Wfm Dış Id",
    accessorKey: "WfmExternalId",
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
    accessorKey: "InstallationId",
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
    accessorKey: "TransformerInstallationNo",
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
  // 8. Crm Tanımı - Input
  {
    header: "Crm Tanımı",
    accessorKey: "CrmDescription",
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
    accessorKey: "NotificationSubjectCode",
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
    accessorKey: "StatusTypeId",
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
  // 11. Bildirim Çözüm Kodu - Dropdown
  {
    header: "Bildirim Çözüm Kodu",
    accessorKey: "NotificationResolutionCode",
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
    accessorKey: "Priority",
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
    accessorKey: "RegistrationDateTime",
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
    accessorKey: "NetworkElementId",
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
    accessorKey: "ComponentCbsId",
    filterComponent: (onFilterChange: (value: string | number) => void) => (
      <div className="table-header-filter-content">
        <Input
          placeholder="Değeri giriniz"
          onChange={(e) => onFilterChange(e.target.value)}
        />
      </div>
    ),
  },
  // 16. Koordinat - Input
  {
    header: "Koordinat",
    accessorKey: "Coordinates",
    filterComponent: (onFilterChange: (value: string | number) => void) => (
      <div className="table-header-filter-content">
        <Input
          placeholder="Değeri giriniz"
          onChange={(e) => onFilterChange(e.target.value)}
        />
      </div>
    ),
  },
  // 17. Crm Bilgisi - Textarea
  {
    header: "Crm Bilgisi",
    accessorKey: "CrmInfo",
    filterComponent: (onFilterChange: (value: string | number) => void) => (
      <div className="table-header-filter-content">
        <TextArea
          placeholder="Değeri giriniz"
          onChange={(e) => onFilterChange(e.target.value)}
        />
      </div>
    ),
  },
  // 18. Tanım - Input
  {
    header: "Tanım",
    accessorKey: "Description",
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
  // 19. Bildirim Şebeke Unsuru GIS Adı - Input
  {
    header: "Bildirim Şebeke Unsuru GIS Adı",
    accessorKey: "NotificationGisName",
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
  // 20. Kesinti Şebeke Unsuru GIS Adı - Input
  {
    header: "Kesinti Şebeke Unsuru GIS Adı",
    accessorKey: "OutageGisName",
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
  // 21. Organizasyonel Birim Id - Dropdown
  {
    header: "Organizasyonel Birim Id",
    accessorKey: "OrganizationalUnitId",
    size: 300,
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
  // 22. Kesintiden Ayrılma Durumu - Dropdown
  {
    header: "Kesintiden Ayrılma Durumu",
    accessorKey: "DisconnectionStatus",
    size: 300,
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
  // 23. Bildirimin Kaynağı - Input
  {
    header: "Bildirimin Kaynağı",
    accessorKey: "NotificationSource",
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
  // 24. OMP ID - Input
  {
    header: "OMP ID",
    accessorKey: "OmpId",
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
    size: 150,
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
