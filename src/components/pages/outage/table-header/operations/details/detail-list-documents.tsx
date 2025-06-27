import { Loader } from "@/components/ui/loader/loader";
import Table from "@/components/ui/Table/table";
import { getOutageDetailsColumns } from "@/helpers/data/outage";
import { useOutageDetailListDocuments } from "@/hooks/outage/use-get-detail-drawer";
import DetailsUploadTableHeader from "./details-upload-table-header";
import { useFileDownload } from "@/hooks/use-file-download";
import Modal from "@/components/ui/modal-wrapper/modal-wrapper";
import DownloadModal from "./download-modal";
import { NotificationModal } from "@/components/ui/notification/notification-modal/notification-modal";
import { DangerSvg } from "@/assets/icons/danger-svg";
import { useState } from "react";

export const DetailListDocuments = ({
  chosenRows,
  selectedRows,
}: {
  chosenRows: any;
  selectedRows: any;
}) => {
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  const [isOpen, setIsOpen] = useState(false);
  const fileDownload = useFileDownload({ queryKey: "CheckOutageDocumentList" });
  const handleCloseDeleteModal = () => {
    setIsDeleteModalOpen(false);
  };
  const handleDeleteCancel = () => {
    setIsDeleteModalOpen(false);
  };
  const handleDeleteConfirm = () => {
    setIsDeleteModalOpen(false);
  };
  const handleDelete = (id: number) => {
    console.log("🚀 ~ handleDelete ~ id:", id);
    setIsDeleteModalOpen(true);
  };

  const handleDownload = (id: number) => {
    fileDownload.mutate(id);
  };
  const columns = getOutageDetailsColumns({
    onDelete: handleDelete,
    onDownload: handleDownload,
  });
  const { data, isLoading, isPending } = useOutageDetailListDocuments({
    outageId: chosenRows,
  });

        console.log("🚀 ~ datwefwefa:", data)
  return (
    <>
      <Table
        data={data?.responseList[0]?.data?.items ?? []}
        columns={columns}
        isLoading={isLoading || isPending}
        renderLoading={() => <Loader />}
        maxHeight="400px"
        hasPagination={false}
        headerChildren={<DetailsUploadTableHeader setIsOpen={setIsOpen} />}
      />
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
        <p className="settings-rol-alert-notification-body">
          Doküman 12345-001’i silmek istediğinizden emin misiniz?{" "}
        </p>
      </NotificationModal>
    </>
  );
};
