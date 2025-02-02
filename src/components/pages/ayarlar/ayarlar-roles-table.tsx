import { DangerSvg } from "@/assets/icons/danger-svg";
import { EditSvg } from "@/assets/icons/edit-svg";
import { TrashSvg } from "@/assets/icons/trash-svg";
import Modal from "@/components/ui/modal-wrapper/modal-wrapper";
import { NotificationModal } from "@/components/ui/notification-modal/notification-modal";
import Table from "@/components/ui/Table/table";
import { ayarlarRolesTableData } from "@/helpers/data/ayarlar";
import { useState } from "react";
import { RoleModal } from "./role-modal";

export const AyarlarRolesTable = () => {
  const [isNotifModalOpen, setIsNotifModalOpen] = useState(false);
  const [roleModalOpen, setRoleModalOpen] = useState(false);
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
      header: "Güncelle",
      accessorKey: "actions",
      flex: "unset",
      size: 150,
      cell: () => {
        const handleEdit = () => {
          // console.log("Edit clicked for:", row.original);
          setRoleModalOpen(true);
        };

        const handleDelete = () => {
          // console.log("Delete clicked for:", row.original);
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

  const handleMotifModal = () => {
    setIsNotifModalOpen(false);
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
      />

      <NotificationModal
        isOpen={isNotifModalOpen}
        onClose={handleMotifModal}
        title={"UYARI"}
        onConfirm={handleMotifModal}
        onCancel={handleMotifModal}
        cancelButtonText="Tamam"
        footerType="fullNotif"
        hasCheckBox={false}
        icon={<DangerSvg />}
      >
        <p className="ayarlar-rol-alert-notification-body">
          Rolü silebilmek için kullanıcı sayısı 0 olmalıdır.{" "}
        </p>
      </NotificationModal>
      <Modal
        hasCloseButton={true}
        isOpen={roleModalOpen}
        onClose={() => setRoleModalOpen(false)}
      >
        <RoleModal />
      </Modal>
    </div>
  );
};
