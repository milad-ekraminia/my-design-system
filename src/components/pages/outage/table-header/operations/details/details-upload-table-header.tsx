import { TrashSvg } from "@/assets/icons/trash-svg";
import { Button } from "@/components/ui/button/button";
import Modal from "@/components/ui/modal-wrapper/modal-wrapper";
import { useState } from "react";
import DownloadModal from "./download-modal";
import { UploadSvgIcon } from "@/assets/icons/upload-svg-icon";
import { DownloadSvgIcon } from "@/assets/icons/download-svg-icon";
interface DetailsUploadTableHeaderProps {
  selectedRows: number[];
}
const DetailsUploadTableHeader = ({
  selectedRows,
}: DetailsUploadTableHeaderProps) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <>
      <div className="details-document-header">
        <h2 className="title">Dokümanlar Listesi</h2>
        <div className="details-document-header__actions">
          <Button
            disabled={selectedRows?.length < 1}
            variant="danger"
            leftIcon={<TrashSvg stroke="#fff" />}
          >
            sil
          </Button>
          <Button
            variant="primary"
            leftIcon={<DownloadSvgIcon />}
            disabled={selectedRows?.length != 1}
            onClick={() => setIsOpen(true)}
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
    </>
  );
};

export default DetailsUploadTableHeader;
