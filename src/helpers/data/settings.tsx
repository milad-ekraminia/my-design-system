import { FilesSvg } from "@/assets/icons/files-svg";
import { BellSvg } from "@/assets/icons/bell-svg";
import { NetworkSvg } from "@/assets/icons/network-svg";
import { MapSvg } from "@/assets/icons/map-svg";
import { RotateArrowSvg } from "@/assets/icons/rotate-arrow-svg";
import { TrashSvg } from "@/assets/icons/trash-svg";
import { EditSvg } from "@/assets/icons/edit-svg";
import {
  SettingsUserDataType,
  RoleTableRowType,
} from "@/types/components/pages/settings";
export const settingsTopCards = [
  {
    title: "Planlı SMS Ayarları",
    deescription: "Şablonları",
    btnText: "Şablonları Görüntüle",
    id: 0,
  },
  {
    title: "Plansız SMS Ayarları",
    deescription: "Şablonları",
    btnText: "Şablonları Görüntüle",
    id: 1,
  },
  {
    title: "KVKK Ayarları",
    deescription: "Şablonları",
    btnText: "Şablonları Görüntüle",
    id: 2,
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
export const settingsSmsTabs = [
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
    name: "Sistem Yönetici",
    lastName: "128",
    userName: "2",
    email: " 2024-10-22",
    status: "Pasif",
  },
  {
    name: "Sistem Yönetici",
    lastName: "128",
    userName: "2",
    email: " 2024-10-22",
    status: "Pasif",
  },
  {
    name: "Sistem Yönetici",
    lastName: "128",
    userName: "2",
    email: " 2024-10-22",

    status: "Pasif",
  },
  {
    name: "Sistem Yönetici",
    lastName: "128",
    userName: "2",
    email: " 2024-10-22",

    status: "Pasif",
  },
  {
    name: "Sistem Yönetici",
    lastName: "128",
    userName: "2",
    email: " 2024-10-22",

    status: "Pasif",
  },
];
export const rolesData = {
  categories: [
    {
      id: "1",
      Icon: BellSvg,
      name: "Bildirmler",
      permissions: [
        { id: "1", name: "Bildirmleri listele", enabled: true },
        { id: "2", name: "Bildirmleri kesintiye ata", enabled: false },
        { id: "3", name: "Bildirmleri listele", enabled: false },
        { id: "4", name: "Bildirmleri kesintiye ata", enabled: true },
      ],
    },
    {
      id: "2",
      name: "Kesintiler",
      Icon: NetworkSvg,
      permissions: [
        { id: "1", name: "Kesintiler listele", enabled: true },
        { id: "2", name: "Kesintiler kesintiye ata", enabled: false },
        { id: "3", name: "Kesintiler listele", enabled: false },
        { id: "4", name: "Kesintiler kesintiye ata", enabled: true },
      ],
    },
    {
      id: "3",
      name: "Harita",
      Icon: MapSvg,
      permissions: [
        { id: "1", name: "Harita listele", enabled: true },
        { id: "2", name: "Harita kesintiye ata", enabled: false },
        { id: "3", name: "Harita listele", enabled: false },
        { id: "4", name: "Harita kesintiye ata", enabled: true },
      ],
    },
    {
      id: "4",
      name: "Raporlar",
      Icon: FilesSvg,
      permissions: [
        { id: "1", name: "Raporlar listele", enabled: true },
        { id: "2", name: "Raporlar kesintiye ata", enabled: false },
        { id: "3", name: "Raporlar listele", enabled: false },
        { id: "4", name: "Raporlar kesintiye ata", enabled: true },
      ],
    },
    {
      id: "5",
      name: "Yaşam Döngüsü",
      Icon: RotateArrowSvg,
      permissions: [
        { id: "1", name: "Yaşam Döngüsü listele", enabled: true },
        { id: "2", name: "Yaşam Döngüsü kesintiye ata", enabled: false },
        { id: "3", name: "Yaşam Döngüsü listele", enabled: false },
        { id: "4", name: "Yaşam Döngüsü kesintiye ata", enabled: true },
      ],
    },
  ],
  fullControl: false,
};
export const userTableColumn = [
  {
    header: "Adi",
    accessorKey: "name",
    flex: "unset",
    size: 150,
  },

  {
    header: "Soyadı ",
    accessorKey: "lastName",
    flex: "unset",
    size: 150,
  },
  {
    header: "Kullanıcı Adı",
    accessorKey: "userName",
    flex: "unset",
    size: 150,
  },
  {
    header: "E-Posta",
    accessorKey: "email",
    flex: "unset",
    size: 150,
  },
  {
    header: "İletişim Numarası",
    accessorKey: "phoneNumber",
    flex: "unset",
    size: 150,
  },
  {
    header: "Birim ",
    accessorKey: "unit",
    flex: "unset",
    size: 150,
  },
  {
    header: "Roller",
    accessorKey: "roles",
    flex: "unset",
    size: 150,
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
    header: "",
    accessorKey: "lastText",
    flex: "unset",
    size: 150,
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
  {
    header: "Statü",
    accessorKey: "Status",
    flex: "unset",
    size: 150,
    cell: ({ row }: { row: { original: RoleTableRowType } }) => (
      <span
        style={{
          fontSize: "14px",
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
