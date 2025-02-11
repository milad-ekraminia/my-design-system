import { DownloadSvg } from "@/assets/icons/download-svg";
import { SettingSvg } from "@/assets/icons/setting-svg";
import { Button } from "@/components/ui/button/button";
import { DropdownWrapper } from "@/components/ui/dropdown/dropdown-wrapper/drop-down-wrapper";
import { Operations } from "@/components/ui/Table/operations/operations";
import SearchContent from "./search-content";

const NotificationTableHeader = () => {
  return (
    <div className="table-wrapper__header">
      <span className="table-wrapper__header-title">Bildirimlar listesi</span>

      <div className="table-wrapper__header-actions">
        <Operations />
        <Button onClick={() => {}} leftIcon={<DownloadSvg />}>
          <span className="">Dışa Aktar</span>
        </Button>
        <DropdownWrapper
          title="Listelenecek Sütunlar"
          toggleBtn={<Button leftIcon={<SettingSvg />} variant="secondary" />}
          closeButton={true}
          leftOffset="-250px"
          bottomButtons={
            <div>
              <Button variant="primary">Filtre</Button>
              <Button variant="secondary">Sil</Button>
            </div>
          }
        >
          <SearchContent />
        </DropdownWrapper>
      </div>
    </div>
  );
};

export default NotificationTableHeader;
