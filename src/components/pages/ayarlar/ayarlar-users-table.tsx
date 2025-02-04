import { AddPlusSvg } from "@/assets/icons/add-plus-svg";
import { DangerSvg } from "@/assets/icons/danger-svg";
import { DownloadSvg } from "@/assets/icons/download-svg";
import { SearchSvg } from "@/assets/icons/search-svg";
import { TrashSvg } from "@/assets/icons/trash-svg";
import { Button } from "@/components/ui/button/button";
import { Input } from "@/components/ui/input/Input";
import { NotificationModal } from "@/components/ui/notification-modal/notification-modal";
import Table from "@/components/ui/Table/table";
import { ayarlarUsersTableData } from "@/helpers/data/ayarlar";
import { useState } from "react";
import { AddNewUser } from "./modals/add-new-user";
import { TextEditorSvg } from "@/assets/icons/text-editor-svg";
import { ArrowLeftSvg } from "@/assets/icons/arrow-left-svg";
interface UserData {
  adi: string;
  soyadı: string;
  kullanıcıAdı: string;
  ePosta: string;
  iletişimNumarası: string;
  birim: string;
  roller: string;
  statü: "Aktif" | "Pasif";
  sistemKayıtTarihi: string;
  lastText?: string;
}

const ayarlarTableColumn = [
  {
    header: "Adi",
    accessorKey: "adi",
    flex: "unset",
    size: 150,
  },

  {
    header: "Soyadı ",
    accessorKey: "soyadı",
    flex: "unset",
    size: 150,
  },
  {
    header: "Kullanıcı Adı",
    accessorKey: "kullanıcıAdı",
    flex: "unset",
    size: 150,
  },
  {
    header: "E-Posta",
    accessorKey: "ePosta",
    flex: "unset",
    size: 150,
  },
  {
    header: "İletişim Numarası",
    accessorKey: "iletişimNumarası",
    flex: "unset",
    size: 150,
  },
  {
    header: "Birim ",
    accessorKey: "birim",
    flex: "unset",
    size: 150,
  },
  {
    header: "Roller",
    accessorKey: "roller",
    flex: "unset",
    size: 150,
  },
  {
    header: "Statü",
    accessorKey: "statü",
    flex: "unset",
    size: 150,
    // will fix after api
    cell: ({ row }: { row: { original: UserData } }) => (
      <span
        style={{
          fontSize: "12px",
          padding: "2px 8px",
          borderRadius: "16px",
          width: "55px",
          height: "22px",

          backgroundColor:
            row.original.statü === "Aktif" ? "#ECFDF3" : "#FEF3F2",
          color: row.original.statü === "Aktif" ? "#067647" : "#B42318",
          border:
            row.original.statü === "Aktif"
              ? "1px solid #ABEFC6 "
              : "1px solid #FECDCA ",
          fontWeight: "500",
        }}
      >
        {row.original.statü}
      </span>
    ),
  },

  {
    header: "Son Giriş Tarihi",
    accessorKey: "sistemKayıtTarihi",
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
interface AyarlarUsersTableProps {
  handlebackClick: (section: string) => void;
}
export const AyarlarUsersTable = ({
  handlebackClick,
}: AyarlarUsersTableProps) => {
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [addUserModalOpen, setAddUserModalOpen] = useState(false);
  const handleCloseDeleteModal = () => {
    setIsDeleteModalOpen(false);
  };
  const handleDeleteCancel = () => {
    setIsDeleteModalOpen(false);
  };

  const handleDeleteConfirm = () => {
    setIsDeleteModalOpen(false);
  };
  const handleAddUserCloseModal = () => {
    setAddUserModalOpen(false);
  };
  const handleAddUserCancel = () => {
    setAddUserModalOpen(false);
  };

  const handleAddUserConfirm = () => {
    setAddUserModalOpen(false);
  };
  const tableHeader = () => {
    return (
      <div className="table-wrapper__header">
        <div className="table-wrapper__header-title">
          <Button
            leftIcon={<ArrowLeftSvg />}
            variant="secondary"
            onClick={() => handlebackClick("")}
          ></Button>
          <span className="">Kullanıcı Ayarları</span>
        </div>
        <div className="table-wrapper__header-actions">
          <div className="table-wrapper__header-search">
            <Input leftIcon={<SearchSvg />} placeholder="Kullanıcı arama ..." />
          </div>
          <Button
            variant="primary"
            leftIcon={<AddPlusSvg />}
            onClick={() => {
              setAddUserModalOpen(true);
            }}
          >
            Kullanıcı Ekle
          </Button>
          <Button
            variant="secondary"
            leftIcon={<DownloadSvg stroke="#175CD3" />}
          >
            Dışa Aktar
          </Button>
          <Button
            variant="secondary"
            leftIcon={<TrashSvg />}
            // disabled
            onClick={() => {
              setIsDeleteModalOpen(true);
            }}
          >
            Sil
          </Button>
        </div>
      </div>
    );
  };

  return (
    <>
      <Table
        data={ayarlarUsersTableData}
        columns={ayarlarTableColumn}
        rowBgColor="bg-light"
        headerBgColor="bg-dark"
        headerTextColor="text-white"
        hideHeader={false}
        openmasterdetail={false}
        isLoading={false}
        renderLoading={() => <div>Loading...</div>}
        maxHeight="400px"
        headerChildren={tableHeader()}
      />
      <NotificationModal
        isOpen={isDeleteModalOpen}
        onClose={handleCloseDeleteModal}
        title={"UYARI"}
        onConfirm={handleDeleteConfirm}
        onCancel={handleDeleteCancel}
        submitButtonText="Sil"
        cancelButtonText="Vazgeç"
        footerType="confirmationError"
        icon={<DangerSvg />}
      >
        <p className="ayarlar-rol-alert-notification-body">
          Kullanıcı Mehmet Aslan’i silmek istediğinizden emin misiniz?
        </p>
      </NotificationModal>
      <NotificationModal
        isOpen={addUserModalOpen}
        onClose={handleAddUserCloseModal}
        title={"Yeni Kullanıcı Ekleme"}
        onConfirm={handleAddUserConfirm}
        onCancel={handleAddUserCancel}
        submitButtonText="Kaydet"
        cancelButtonText="Vazgeç"
        footerType="addNotif"
        icon={<TextEditorSvg />}
      >
        <AddNewUser />
      </NotificationModal>
    </>
  );
};
