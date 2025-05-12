import { DangerSvg } from "@/assets/icons/danger-svg";
import { DownloadSvgIcon } from "@/assets/icons/download-svg-icon";
import { TrashSvg } from "@/assets/icons/trash-svg";
import { UploadSvgIcon } from "@/assets/icons/upload-svg-icon";
import { Button } from "@/components/ui/button/button";
import Modal from "@/components/ui/modal-wrapper/modal-wrapper";
import { NotificationModal } from "@/components/ui/notification/notification-modal/notification-modal";
import { useState } from "react";
import DownloadModal from "./download-modal";
interface DetailsUploadTableHeaderProps {
  selectedRows: number[];
  setIsDeleteModalOpen: any;
  isDeleteModalOpen: boolean;
}
const DetailsUploadTableHeader = ({
  selectedRows,
  setIsDeleteModalOpen, isDeleteModalOpen
}: DetailsUploadTableHeaderProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const handleCloseDeleteModal = () => {
    setIsDeleteModalOpen(false);
  };
  const handleDeleteCancel = () => {
    setIsDeleteModalOpen(false);
  };
  const handleDeleteConfirm = () => {
    setIsDeleteModalOpen(false);
  };
  return (
    <>
      <div className="details-document-header">
        <h2 className="title">Dokümanlar Listesi</h2>
        <div className="details-document-header__actions">
          <Button
            disabled={selectedRows?.length < 1}
            variant="danger"
            leftIcon={<TrashSvg stroke="#fff" />}
            onClick={() => setIsDeleteModalOpen(true)}
          >
            Seçilenleri Sil
          </Button>
          <Button
            variant="primary"
            leftIcon={<DownloadSvgIcon />}
            disabled={selectedRows?.length == 0}
            onClick={() => { }}
          >
            İndir
          </Button>
          <Button
            variant="primary"
            leftIcon={<UploadSvgIcon />}
            onClick={() => setIsOpen(true)}
          >
            Yükle
          </Button>
        </div>
      </div>
      <Modal isOpen={isOpen} onClose={() => setIsOpen(false)}>
        <DownloadModal />
      </Modal>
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
        {selectedRows?.length > 1 ? (
          <p className="settings-rol-alert-notification-body">
            {selectedRows?.length} dokümanı silmek istediğinizden emin misiniz?
          </p>
        ) : (
          <p className="settings-rol-alert-notification-body">
            Doküman 12345-001’i silmek istediğinizden emin misiniz?{" "}
          </p>
        )}
      </NotificationModal>
    </>
  );
};

export default DetailsUploadTableHeader;
