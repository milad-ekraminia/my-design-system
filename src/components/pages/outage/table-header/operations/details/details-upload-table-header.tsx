import { DownloadSvg } from "@/assets/icons/download-svg";
import { TrashSvg } from "@/assets/icons/trash-svg";
import { Button } from "@/components/ui/button/button";
interface DetailsUploadTableHeaderProps {
  selectedRows: number[];
}
const DetailsUploadTableHeader = ({
  selectedRows,
}: DetailsUploadTableHeaderProps) => {
  return (
    <div className="detailsUploadHeader">
      <h2 className="title">Dokümanlar Listesi</h2>
      <div className="actions">
        <Button
          disabled={selectedRows?.length < 1}
          variant="danger"
          leftIcon={<TrashSvg stroke="#fff" />}
        >
          sil
        </Button>
        <Button
          variant="secondary"
          leftIcon={<DownloadSvg stroke="#98A2B3" />}
          disabled={selectedRows?.length < 1}
        >
          Yükle
        </Button>
      </div>
    </div>
  );
};

export default DetailsUploadTableHeader;
