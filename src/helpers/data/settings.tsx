import { FilesSvg } from "@/assets/icons/files-svg";
import { BellSvg } from "@/assets/icons/bell-svg";
import { NetworkSvg } from "@/assets/icons/network-svg";
import { MapSvg } from "@/assets/icons/map-svg";
import { RotateArrowSvg } from "@/assets/icons/rotate-arrow-svg";
import { TrashSvg } from "@/assets/icons/trash-svg";
import { EditSvg } from "@/assets/icons/edit-svg";
import {
  SettingsUserDataType,
} from "@/types/components/pages/settings";
import SelectInput from "@/components/ui/input/select-input/select-input";
import { Input } from "@/components/ui/input/Input";
import { MailsSvg } from "@/assets/icons/mails-svg";
import { EmailsSvg } from "@/assets/icons/emails-svg";
import { OpenMailSvg } from "@/assets/icons/open-mail-svg";
import { InterfaceSvg } from "@/assets/icons/interface-svg";
import { ChartAnalyticsSvg } from "@/assets/icons/chart-analytics-svg";
import { GearSvg } from "@/assets/icons/gear-svg";
export const settingsTopCards = [
  {
    title: "Planlı SMS Ayarları",
    btnText: "Ayarları Görüntüle",
    id: 0,
    type: "planned",
    icon: <MailsSvg />,
  },
  {
    title: "Plansız SMS Ayarları",
    btnText: "Ayarları Görüntüle",
    id: 1,
    type: "unPlanned",
    icon: <EmailsSvg />,
  },
  {
    title: "Genel SMS Ayarları",
    btnText: "Ayarları Görüntüle",
    id: 2,
    type: "general",
    icon: <OpenMailSvg />,
  },
];
export const settingsBotCards = [
  {
    title: "Kullanıcı Ayarları",
    primaryBtnText: "Yönetim",
    secondaryBtnText: "Ayarları Görüntüle",
    id: 0,
  },
  {
    title: "Rol ve Yetki Ayarları ",
    secondaryBtnText: "Rol ve Yetkileri Görüntüle",
    id: 1,
  },
];
export const plannedSmsTabs = [
  {
    title: "Planlandı",
    value: "planned",
    id: 0,
  },
  {
    title: "Başladı",
    value: "started",
    id: 1,
  },
  {
    title: "Tamamlandı",
    value: "done",
    id: 2,
  },
  {
    title: "Güncellendi",
    value: "updated",
    id: 3,
  },
  {
    title: "İptal Edildi",
    value: "rejected",
    id: 4,
  },
];
export const unPlannedSmsTabs = [
  {
    title: "Başladı",
    value: "planned",
    id: 0,
  },
  {
    title: "Tamamlandı",
    value: "started",
    id: 1,
  },
  {
    title: "Güncellendi",
    value: "updated",
    id: 2,
  },
  {
    title: "İptal Edildi",
    value: "rejected",
    id: 3,
  },
];
export const settingsMessagesList = [
  {
    id: 0,
    text: "Değerli müşterimiz, bölgenizde etkileneceğiniz kesinti planlanmıştır.",
  },
  {
    id: 1,
    text: "Sayın abonemiz, bölgenizde etkileneceğiniz kesinti planlanmıştır.",
  },
  {
    id: 2,
    text: "Sayın abonemiz, bölgenizde 18:00 - 20:00 saatleri arası etkileneceğiniz kesinti planlanmıştır.",
  },
  {
    id: 3,
    text: "Sayın abonemiz, bölgenizde 15 Kasım 18:00 - 20:00 saatleri arası etkileneceğiniz kesinti planlanmıştır. İyi günler.",
  },
  {
    id: 4,
    text: "Sayın abonemiz, bölgenizde 15 Kasım 18:00 - 20:00 saatleri arası 2 saat etkileneceğiniz kesinti kapsamında kesinti planlanmıştır. İyi günler.",
  },
];

export const settingsUsersTableData = [
  {
    id: 1,
    name: "Ceylan",
    lastName: "Kaçmaz",
    userName: "ceylan.kacmaz",
    email: " xx@dedas.com.tr",
    phoneNumber: "5305000000",
    unit: "Diyerbakir",
    roles: "Sistem Yönetici",
    status: "Aktif",
    systemRecordDate: "2024-10-22",
    lastText: "Güncelle",
  },
  {
    id: 2,
    name: "Ceylan",
    lastName: "Kaçmaz",
    userName: "ceylan.kacmaz",
    email: " xx@dedas.com.tr",
    phoneNumber: "5305000000",
    unit: "Diyerbakir",
    roles: "Sistem Yönetici",
    status: "Pasif",
    systemRecordDate: "2024-10-22",
    lastText: "Güncelle",
  },
  {
    id: 3,
    name: "Ceylan",
    lastName: "Kaçmaz",
    userName: "ceylan.kacmaz",
    email: " xx@dedas.com.tr",
    phoneNumber: "5305000000",
    unit: "Diyerbakir",
    roles: "Sistem Yönetici",
    status: "Aktif",
    systemRecordDate: "2024-10-22",
    lastText: "Güncelle",
  },
  {
    id: 4,
    name: "Ceylan",
    lastName: "Kaçmaz",
    userName: "ceylan.kacmaz",
    email: " xx@dedas.com.tr",
    phoneNumber: "5305000000",
    unit: "Diyerbakir",
    roles: "Sistem Yönetici",
    status: "Aktif",
    systemRecordDate: "2024-10-22",
    lastText: "Güncelle",
  },
  {
    id: 5,
    name: "Ceylan",
    lastName: "Kaçmaz",
    userName: "ceylan.kacmaz",
    email: " xx@dedas.com.tr",
    phoneNumber: "5305000000",
    unit: "Diyerbakir",
    roles: "Sistem Yönetici",
    status: "Aktif",
    systemRecordDate: "2024-10-22",
    lastText: "Güncelle",
  },
];
export const settingsAddNewUserRegions = [
  {
    displayName: "Batman",
    value: 1,
    id: 1,
    childrens: [
      { displayName: "Yenişehir", value: 1, id: 1 },
      { displayName: "Yenişehir1", value: 2, id: 2 },
      { displayName: "Yenişehir2", value: 3, id: 3 },
    ],
  },
  {
    displayName: "Diyarbakır",
    value: 2,
    id: 2,
    childrens: [
      { displayName: "Yenişehir", value: 1, id: 1 },
      { displayName: "Yenişehir1", value: 2, id: 2 },
      { displayName: "Yenişehir2", value: 3, id: 3 },
    ],
  },
  {
    displayName: "Mardin",
    value: 3,
    id: 3,
    childrens: [
      { displayName: "Yenişehir", value: 1, id: 1 },
      { displayName: "Yenişehir1", value: 2, id: 2 },
      { displayName: "Yenişehir2", value: 3, id: 3 },
    ],
  },
];
export const settingsRolesTableData = [
  {
    id: 1,
    name: "Sistem Yönetici",
    Grantee: "DEDAŞ",
    lastName: "128",
    userName: "2",
    email: " 2024-10-22",
    status: "Pasif",
  },
  {
    id: 2,
    name: "Yönetici",
    Grantee: "DEDAŞ",
    lastName: "128",
    userName: "2",
    email: " 2024-10-22",
    status: "Pasif",
  },
  {
    id: 3,
    name: "Mühendis",
    Grantee: "DEDAŞ",
    lastName: "128",
    userName: "2",
    email: " 2024-10-22",

    status: "Pasif",
  },
  {
    id: 4,
    name: "Operatör ",
    Grantee: "DEDAŞ",
    lastName: "128",
    userName: "2",
    email: " 2024-10-22",

    status: "Pasif",
  },
  {
    id: 5,
    name: "Sistem Yönetici",
    Grantee: "DEDAŞ",
    lastName: "128",
    userName: "2",
    email: " 2024-10-22",

    status: "Pasif",
  },
];
export const rolesData = {
  categories: [
    {
      id: "0",
      Icon: InterfaceSvg,
      name: "Anasayfa",
      permissions: [
        { id: "1", name: "Genel Bakışı Görüntüleme", enabled: true },
        { id: "2", name: "Kesintileri Görüntüleme", enabled: false },
        { id: "3", name: "Bildirimleri Görüntüleme", enabled: false },
      ],
    },
    {
      id: "1",
      Icon: BellSvg,
      name: "Bildirimler",
      permissions: [
        { id: "1", name: "Bildirim Listesini Görüntüleme", enabled: true },
        { id: "2", name: "Bildirim Listesini İndirebilme", enabled: false },
        { id: "3", name: "Plansız Kesinti Oluşturma", enabled: false },
        { id: "4", name: "Kesintiye Atama", enabled: true },
        { id: "5", name: "Kesintiden Ayırma ", enabled: true },
        { id: "6", name: "Bildirimi Haritada Gösterme ", enabled: true },
        { id: "7", name: "Bildirim Detayına Gitme ", enabled: true },
        { id: "8", name: "Bildirimi İptal Etme ", enabled: true },
        {
          id: "9",
          name: "Bildirimi Farklı Operasyon Birimine Yönlendirme ",
          enabled: true,
        },
      ],
    },
    {
      id: "2",
      name: "Kesintiler",
      Icon: NetworkSvg,
      permissions: [
        { id: "1", name: "Kesinti Listesini Görüntüleme ", enabled: true },
        { id: "2", name: "Kesinti Listesini İndirebilme", enabled: false },
        { id: "3", name: "Plansız Kesinti Oluşturma ", enabled: false },
        { id: "4", name: "Planlı Kesinti Oluşturma", enabled: true },
        { id: "5", name: "Kesintiyi Ağaçta Gösterme", enabled: true },
        { id: "6", name: "Kademe Oluşturma", enabled: true },
        { id: "7", name: "Kesintinin Detayına Gitme", enabled: true },
        { id: "8", name: "Kesintiyi Haritada Gösterme", enabled: true },
        { id: "9", name: "Kesintiyi İptal Etme", enabled: true },
        { id: "10", name: "Kesintiyi Tekil/Toplu Arşivleme", enabled: true },
        {
          id: "11",
          name: "Kesintiyi Farklı Operasyon Birimine Yönlendirme",
          enabled: true,
        },
        { id: "12", name: "Kesintiye Enerji Verme", enabled: true },
        {
          id: "13",
          name: "Kesinti Detay Sayfasını Görüntüleme/İndirme",
          enabled: true,
        },
        { id: "14", name: "Kesinti Dökümanlarını Görüntüleme", enabled: true },
        { id: "15", name: "Kesintiye Doküman Yükleme", enabled: true },
        { id: "16", name: "Kesinti Dökümanını Silme", enabled: true },
        { id: "17", name: "Kesintiye Kademe Ekleme", enabled: true },
        { id: "18", name: "Planlı Kesinti Onaylama", enabled: true },
        {
          id: "19",
          name: "Kesinti Veri Düzeltme Şablonu Görüntüleme/İndirme",
          enabled: true,
        },
        { id: "20", name: "Kesinti Toplu Veri Düzeltme", enabled: true },
        { id: "21", name: "Kesinti Arşiv Güncelleme", enabled: true },
      ],
    },
    {
      id: "3",
      name: "Harita",
      Icon: MapSvg,
      permissions: [
        {
          id: "1",
          name: "Uzun Süreli Kesintiler Listesini Görüntüleme",
          enabled: true,
        },
        { id: "2", name: "Poligon Çizebilme", enabled: false },
        {
          id: "3",
          name: "Kesintiye Bağlama/Manuel Birleştirme",
          enabled: false,
        },
        { id: "4", name: "Özet Bilgileri Görüntüleme", enabled: true },
        { id: "5", name: "Harita Katmanlarını Görüntüleme", enabled: true },
        { id: "6", name: "Harita Dashboard Görüntüleme", enabled: true },
        { id: "7", name: "Manevra/Pozisyon Değişikliği ", enabled: true },
      ],
    },
    {
      id: "4",
      name: "Raporlar",
      Icon: FilesSvg,
      permissions: [
        {
          id: "1",
          name: "EPDK Raporlarını Görüntüleme/İndirme",
          enabled: true,
        },
        {
          id: "2",
          name: "CBS Bağlantısallık Raporlarını Görüntüleme/İndirme",
          enabled: false,
        },
        { id: "3", name: "Rapor Oluşturma", enabled: false },
      ],
    },
    {
      id: "5",
      name: "Yaşam Döngüsü",
      Icon: RotateArrowSvg,
      permissions: [
        { id: "1", name: "Kesinti Yaşam Döngüsü Görüntüleme", enabled: true },
        {
          id: "2",
          name: "Kesinti Yaşam Döngüsü Listelerini İndirme",
          enabled: false,
        },
      ],
    },
    {
      id: "6",
      name: "SMS",
      Icon: ChartAnalyticsSvg,
      permissions: [
        {
          id: "1",
          name: "Plansız SMS/E-Mail Şablonu Görüntüleme",
          enabled: true,
        },
        // { id: "2", name: "Kesinti", enabled: true },
        {
          id: "3",
          name: "Plansız SMS/E-Mail Şablonu Oluşturma",
          enabled: true,
        },
        {
          id: "4",
          name: "Plansız SMS/E-Mail Şablon Güncelleme",
          enabled: true,
        },
        { id: "5", name: "Plansız SMS/E-Mail Tetikleme", enabled: true },
        { id: "6", name: "Plansız Kesinti Manuel Tetikleme", enabled: true },
        {
          id: "7",
          name: "Plansız Kesinti Onaylama(Belirlenen Müşteriyi Geçerse)",
          enabled: true,
        },
        {
          id: "8",
          name: "Plansız Kesintilerde SMS/E-Mail Gönderim Süresi Belirleme",
          enabled: true,
        },
        {
          id: "9",
          name: "Planlı SMS/E-Mail Şablonu Görüntüleme",
          enabled: true,
        },
        {
          id: "10",
          name: "Planlı SMS/E-Mail Şablonu Oluşturma",
          enabled: true,
        },
        {
          id: "11",
          name: "Planlı SMS/E-Mail Şablonu Güncelleme",
          enabled: true,
        },
        {
          id: "12",
          name: "Planlı Kesinti SMS/E-Mail Tetikleme",
          enabled: true,
        },
        { id: "13", name: "Planlı Kesinti Onaya Gönderme", enabled: true },
        { id: "14", name: "Planlı Kesinti Onaylama", enabled: true },
        { id: "15", name: "Planlı Kesinti 1. Kullanıcı Onayı", enabled: true },
        { id: "16", name: "Planlı Kesinti 2. Kullanıcı Onayı", enabled: true },
        { id: "17", name: "Planlı Kesinti 3. Kullanıcı Onayı", enabled: true },
        {
          id: "18",
          name: "Planlı Kesintilerde SMS/E-Mail Gönderim Süresi Belirleme",
          enabled: true,
        },
      ],
    },
    {
      id: "7",
      name: "Kullanıcı Ayarları",
      Icon: GearSvg,
      permissions: [
        {
          id: "1",
          name: "Kullanıcı Listesini Görüntüleme/indirme",
          enabled: true,
        },
        { id: "2", name: "Kullanıcı Güncelleme", enabled: true },
        { id: "3", name: "Kullanıcı Ekleme", enabled: true },
        { id: "4", name: "Kullanıcı Silme/Pasife Alma", enabled: true },
        { id: "5", name: "Rol Listesini Görüntüleme/indirme", enabled: true },
        { id: "6", name: "Kullanıcıya Rol Ekleme", enabled: true },
        { id: "7", name: "Kullanıcıya Rol Atama", enabled: true },
        { id: "8", name: "Kullanıcı Rol Güncelleme", enabled: true },
        { id: "9", name: "Kullanıcıya Yetki Verme", enabled: true },
        { id: "10", name: "Kullanıcı Rol Silme", enabled: true },
        { id: "11", name: "KVKK Verilerini Görüntüleme", enabled: true },
        { id: "12", name: "KVKK Verilerini Güncelleme", enabled: true },
      ],
    },
  ],
  fullControl: false,
};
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
    displayName: "Sistem Yönetici",
    value: 1,
    id: 1,
  },
  {
    displayName: "Mühendis/Tekniker",
    value: 2,
    id: 2,
  },
  {
    displayName: "Vardiya Amiri",
    value: 3,
    id: 3,
  },
  {
    displayName: "Mühendis",
    value: 4,
    id: 4,
  },
  {
    displayName: "Tümü",
    value: 4,
    id: 4,
  },
];
export const userTableColumn = (handleDelete: () => void, handleEdit: () => void) => [
  {
    header: "Adı ",
    accessorKey: "name",
    flex: "unset",
    size: 150,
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
    header: "Soyadı ",
    accessorKey: "lastName",
    flex: "unset",
    size: 150,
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
    header: "Kullanıcı Adı",
    accessorKey: "userName",
    flex: "unset",
    size: 150,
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
    header: "E-Posta",
    accessorKey: "email",
    flex: "unset",
    size: 150,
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
    header: "İletişim Numarası",
    accessorKey: "phoneNumber",
    flex: "unset",
    size: 150,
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
    header: "Birim ",
    accessorKey: "unit",
    flex: "unset",
    size: 150,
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
    header: "Roller",
    accessorKey: "roles",
    flex: "unset",
    size: 150,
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
    header: "Statü",
    accessorKey: "status",
    flex: "unset",
    size: 150,
    // will fix after api
    cell: ({ row }: { row: { original: SettingsUserDataType } }) => (
      <span
        style={{
          fontSize: "12px",
          padding: "2px 8px",
          borderRadius: "16px",
          width: "55px",
          height: "22px",

          backgroundColor:
            row.original.status === "Aktif" ? "#ECFDF3" : "#FEF3F2",
          color: row.original.status === "Aktif" ? "#067647" : "#B42318",
          border:
            row.original.status === "Aktif"
              ? "1px solid #ABEFC6 "
              : "1px solid #FECDCA ",
          fontWeight: "500",
        }}
      >
        {row.original.status}
      </span>
    ),
  },

  {
    header: "Son Giriş Tarihi",
    accessorKey: "systemRecordDate",
    flex: "unset",
    size: 150,
  },
  {
    header: "Güncelle",
    accessorKey: "actions",
    flex: "unset",
    size: 150,
    cell: () => (
      <div className="column-action">
        <button onClick={handleDelete}>
          <TrashSvg stroke="#D92D20" />
        </button>
        <button onClick={handleEdit}>
          <EditSvg />
        </button>
      </div>
    ),
  },
];
export const createTableColumns = (
  handleDelete: () => void,
  handleEdit: () => void
) => [
  {
    header: "Rol Adı",
    accessorKey: "name",
    flex: "unset",
    size: 150,
  },
  {
    header: "Yetki Alan",
    accessorKey: "Grantee",
    flex: "unset",
    size: 150,
  },
  {
    header: "Yetki Sayısı ",
    accessorKey: "lastName",
    flex: "unset",
    size: 150,
  },
  {
    header: "Kullanıcı Sayısı",
    accessorKey: "userName",
    flex: "unset",
    size: 150,
  },
  {
    header: "Oluşturma Tarihi",
    accessorKey: "email",
    flex: "unset",
    size: 150,
  },
  // {
  //   header: "Statü",
  //   accessorKey: "Status",
  //   flex: "unset",
  //   size: 150,
  //   cell: ({ row }: { row: { original: RoleTableRowType } }) => (
  //     <span
  //       style={{
  //         fontSize: "14px",
  //         padding: "2px 8px",
  //         borderRadius: "16px",
  //         width: "55px",
  //         height: "22px",
  //         backgroundColor:
  //           row.original.status === "Aktif" ? "#ECFDF3" : "#FEF3F2",
  //         color: row.original.status === "Aktif" ? "#067647" : "#B42318",
  //         border:
  //           row.original.status === "Aktif"
  //             ? "1px solid #ABEFC6 "
  //             : "1px solid #FECDCA ",
  //         fontWeight: "500",
  //       }}
  //     >
  //       {row.original.status}
  //     </span>
  //   ),
  // },
  {
    header: "Güncelle",
    accessorKey: "actions",
    flex: "unset",
    size: 150,
    cell: () => (
      <div className="column-action">
        <button onClick={handleDelete}>
          <TrashSvg stroke="#D92D20" />
        </button>
        <button onClick={handleEdit}>
          <EditSvg />
        </button>
      </div>
    ),
  },
];
export const userModalStatusOptions = [
  {
    displayName: "Aktif",
    value: 1,
    id: 1,
  },
  {
    displayName: "Pasif",
    value: 2,
    id: 2,
  },
];
export const userModalRoleOptions = [
  {
    displayName: "Sistem Yönetici",
    value: 1,
    id: 1,
  },
  {
    displayName: "Yonetici",
    value: 2,
    id: 2,
  },
  {
    displayName: "Mühendis",
    value: 3,
    id: 3,
  },
  {
    displayName: "Operatör",
    value: 4,
    id: 4,
  },
  {
    displayName: "Göruntuleme",
    value: 5,
    id: 5,
  },
  {
    displayName: "Vardiya Amiri",
    value: 6,
    id: 6,
  },
  {
    displayName: "Tekniker",
    value: 7,
    id: 7,
  },
  {
    displayName: "SMS Gönderme",
    value: 8,
    id: 8,
  },
  {
    displayName: "Veri Analiz Raporlama",
    value: 9,
    id: 9,
  },
];
export const kvkkData = [
  {
    displayName: "Sözleşme No",
    status: true,

    id: 1,
  },
  {
    displayName: "Abone Adı-Soyadı ",
    status: true,

    id: 2,
  },
  {
    displayName: "Tesisat No ",
    status: false,
    id: 3,
  },
  {
    displayName: "Abone İletişim No ",
    status: false,
    id: 4,
  },
  {
    displayName: "Abone E-Mail ",
    status: true,
    id: 5,
  },
  {
    displayName: "Abone İl ",
    status: false,
    id: 6,
  },
  {
    displayName: "Abone İlçe ",
    status: true,
    id: 7,
  },
  {
    displayName: "Abone Mahalle ",
    status: true,
    id: 8,
  },
];
export const scheduledSmsPlaceholders = [
  "[İlçe]",
  "[Mahalle]",
  "[Planlanan Başlangıç Tarihi]",
  "[Planlanan Bitiş Tarihi]",
  "[Kesinti Nedeni]",
];
export const unScheduledSmsPlaceholders = [
  "[İlçe]",
  "[Mahalle]",
  "[[Başlangıç Tarihi]]",
  "[[Şikayet Türü]]",
];
