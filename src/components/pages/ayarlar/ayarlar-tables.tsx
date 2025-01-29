import { AddPlusSvg } from "@/assets/icons/add-plus-svg";
import { DangerSvg } from "@/assets/icons/danger-svg";
import { DownloadSvg } from "@/assets/icons/download-svg";
import { SearchSvg } from "@/assets/icons/search-svg";
import { TrashSvg } from "@/assets/icons/trash-svg";
import { Button } from "@/components/ui/button/button";
import { Input } from "@/components/ui/input/Input";
import { NotificationModal } from "@/components/ui/notification-modal/notification-modal";
import Table from "@/components/ui/Table/table";
import { ayarlarTableData } from "@/helpers/data/ayarlar";
import { useState } from "react";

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
    cell: ({ row }) => (
      <span
        style={{
          fontSize: "14px",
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
export const AyarlarTables = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const handleCloseModal = () => {
    setIsModalOpen(false);
  };
  const handleCancel = () => {
    setIsModalOpen(false);
  };

  const handleConfirm = () => {
    setIsModalOpen(false);
  };
  const tableHeader = () => {
    return (
      <div className="table-wrapper__header">
        <div className="table-wrapper__header-search">
          <Input leftIcon={<SearchSvg />} placeholder="Kullanıcı arama ..." />
        </div>
        <div className="table-wrapper__header-actions">
          <Button variant="primary" leftIcon={<AddPlusSvg />}>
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
              setIsModalOpen(true);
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
        data={ayarlarTableData}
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
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        title={"UYARI"}
        onConfirm={handleConfirm}
        onCancel={handleCancel}
        submitButtonText="Sil"
        cancelButtonText="Vazgeç"
        footerType="confirmationError"
        hasCheckBox={false}
        icon={<DangerSvg />}
      >
        <p>Kullanıcı Mehmet Aslan’i silmek istediğinizden emin misiniz?</p>
      </NotificationModal>
    </>
  );
};
