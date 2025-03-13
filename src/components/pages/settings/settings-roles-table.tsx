import { DangerSvg } from "@/assets/icons/danger-svg";
import { NotificationModal } from "@/components/ui/notification/notification-modal/notification-modal";
import { rolesData } from "@/helpers/data/settings";
import { useState } from "react";
import { RoleModal } from "./modals/role-modal";
import RolesTable from "./tables/roles-table";
import Drawer from "@/components/ui/drawer/drawer";
interface SettingsRolesTableProps {
  handlebackClick: (section: string) => void;
}
export const SettingsRolesTable = ({
  handlebackClick,
}: SettingsRolesTableProps) => {
  const [isNotifModalOpen, setIsNotifModalOpen] = useState(false);
  const [roleModalOpen, setRoleModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [notifText , setNotifText] = useState("");
// Seçilen kullanıcılar silinecektir. Onaylıyor musunuz?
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
  const handleAddUserConfirm = () => {
    setRoleModalOpen(false);
  };
  return (
    <div className="add-new-role">
      <RolesTable
        handlebackClick={handlebackClick}
        setIsDeleteModalOpen={setIsDeleteModalOpen}
        setRoleModalOpen={setRoleModalOpen}
        setIsNotifModalOpen={setIsNotifModalOpen}
        setNotifText={setNotifText}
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
        <p className="settings-rol-alert-notification-body">
          Rolü silebilmek için kullanıcı sayısı 0 olmalıdır.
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
        <p className="settings-rol-alert-notification-body">
          Kullanıcı Mehmet Aslan’i silmek istediğinizden emin misiniz?
        </p>
      </NotificationModal>
      <Drawer
        isOpen={roleModalOpen}
        onClose={() => setRoleModalOpen(false)}
        title={"Rol Düzenle"}
        onSubmit={handleAddUserConfirm}
        closeBtnText={"İptal Et"}
        submitBtnText={"Ekle"}
      >
        <RoleModal data={rolesData} />
      </Drawer>
    </div>
  );
};
