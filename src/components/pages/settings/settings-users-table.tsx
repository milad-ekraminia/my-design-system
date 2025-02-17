import { DangerSvg } from "@/assets/icons/danger-svg";

import { NotificationModal } from "@/components/ui/notification/notification-modal/notification-modal";

import { useState } from "react";
import { AddNewUser } from "./modals/add-new-user";
import { TextEditorSvg } from "@/assets/icons/text-editor-svg";
import UsersTable from "./tables/users-table";

interface SettingsUsersTableProps {
  handlebackClick: (section: string) => void;
}
export const SettingsUsersTable = ({
  handlebackClick,
}: SettingsUsersTableProps) => {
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

  return (
    <>
      <UsersTable
        handlebackClick={handlebackClick}
        setIsDeleteModalOpen={setIsDeleteModalOpen}
        setAddUserModalOpen={setAddUserModalOpen}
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
        <p className="settings-rol-alert-notification-body">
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
