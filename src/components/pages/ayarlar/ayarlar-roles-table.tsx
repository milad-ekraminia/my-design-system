import { DangerSvg } from "@/assets/icons/danger-svg";
import { EditSvg } from "@/assets/icons/edit-svg";
import { TrashSvg } from "@/assets/icons/trash-svg";
import Modal from "@/components/ui/modal-wrapper/modal-wrapper";
import { NotificationModal } from "@/components/ui/notification-modal/notification-modal";
import Table from "@/components/ui/Table/table";
import { ayarlarRolesTableData, rolesData } from "@/helpers/data/ayarlar";
import { useState } from "react";
import { Button } from "@/components/ui/button/button";
import { SearchSvg } from "@/assets/icons/search-svg";
import { Input } from "@/components/ui/input/Input";
import { AddPlusSvg } from "@/assets/icons/add-plus-svg";
import { ArrowLeftSvg } from "@/assets/icons/arrow-left-svg";
import { RoleModal } from "./modals/role-modal";
type RowType = {
  adi: string;
  soyadı: string;
  kullanıcıAdı: string;
  ePosta: string;
  statü: "Aktif" | "Deaktif";
  actions?: unknown;
};

interface AyarlarRolesTableProps {
  handlebackClick: (section: string) => void;
}
export const AyarlarRolesTable = ({
  handlebackClick,
}: AyarlarRolesTableProps) => {
  const [isNotifModalOpen, setIsNotifModalOpen] = useState(false);
  const [roleModalOpen, setRoleModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const ayarlarTableColumn = [
    {
      header: "Rol Adı",
      accessorKey: "adi",
      flex: "unset",
      size: 150,
    },

    {
      header: "Yetki Sayısı ",
      accessorKey: "soyadı",
      flex: "unset",
      size: 150,
    },
    {
      header: "Kullanıcı Sayısı",
      accessorKey: "kullanıcıAdı",
      flex: "unset",
      size: 150,
    },
    {
      header: "Oluşturma Tarihi",
      accessorKey: "ePosta",
      flex: "unset",
      size: 150,
    },
    {
      header: "Statü",
      accessorKey: "statü",
      flex: "unset",
      size: 150,
      // will fix after api
      cell: ({ row }: { row: { original: RowType } }) => (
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
      header: "Güncelle",
      accessorKey: "actions",
      flex: "unset",
      size: 150,
      cell: () => {
        const handleEdit = () => {
          setRoleModalOpen(true);
        };

        const handleDelete = () => {
          setIsNotifModalOpen(true);
        };

        return (
          <div className="column-action">
            <button onClick={handleDelete}>
              <TrashSvg stroke="#D92D20" />
            </button>
            <button onClick={handleEdit}>
              <EditSvg />
            </button>
          </div>
        );
      },
    },
  ];
  const handleDeleteCancel = () => {
    setIsDeleteModalOpen(false);
  };

  const handleDeleteConfirm = () => {
    setIsDeleteModalOpen(false);
  };
  const handleMotifModal = () => {
    setIsNotifModalOpen(false);
  };
  const handleCloseDeleteModal = () => {
    setIsDeleteModalOpen(false);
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
          <span className="">Roller listi</span>
        </div>
        <div className="table-wrapper__header-actions">
          <div className="table-wrapper__header-search">
            <Input leftIcon={<SearchSvg />} placeholder="Kullanıcı arama ..." />
          </div>
          <Button
            variant="primary"
            leftIcon={<AddPlusSvg />}
            onClick={() => {
              setRoleModalOpen(true);
            }}
          >
            Yeni rolle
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
    <div className="add-new-role-wrapper">
      <Table
        data={ayarlarRolesTableData}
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
        isOpen={isNotifModalOpen}
        onClose={handleMotifModal}
        title={"UYARI"}
        onConfirm={handleMotifModal}
        onCancel={handleMotifModal}
        cancelButtonText="Tamam"
        footerType="fullNotif"
        icon={<DangerSvg />}
      >
        <p className="ayarlar-rol-alert-notification-body">
          Rolü silebilmek için kullanıcı sayısı 0 olmalıdır.{" "}
        </p>
      </NotificationModal>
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
      <Modal
        hasCloseButton={true}
        isOpen={roleModalOpen}
        onClose={() => setRoleModalOpen(false)}
      >
        <RoleModal data={rolesData} />
      </Modal>
    </div>
  );
};
