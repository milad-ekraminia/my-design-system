import { DownloadSvg } from "@/assets/icons/download-svg";
import { SettingSvg } from "@/assets/icons/setting-svg";
import { Button } from "@/components/ui/button/button";
import { DropdownWrapper } from "@/components/ui/dropdown/dropdown-wrapper/drop-down-wrapper";
import SearchContent from "./search-content";
import { NotificationOperations } from "./operations/notification-operations";

interface NotificationTableHeaderProps {
  selectedRows: number[];
  selectedColumnKeys: string[];
  setSelectedColumnKeys: React.Dispatch<React.SetStateAction<string[]>>;
  columnOrder: string[];
  setColumnOrder: React.Dispatch<React.SetStateAction<string[]>>;
  data:any
}
const NotificationTableHeader = ({
  selectedRows,
  setSelectedColumnKeys,
  selectedColumnKeys,
  columnOrder,
  setColumnOrder,
  data
}: NotificationTableHeaderProps) => {
  return (
    <div className="table-wrapper__header">
      <span className="table-wrapper__header-title">Bildirimler Listesi</span>

      <div className="table-wrapper__header-actions">
        <NotificationOperations selectedRows={selectedRows} data={data} />
        <Button onClick={() => {}} leftIcon={<DownloadSvg />}>
          <span>Dışa Aktar</span>
        </Button>
        <DropdownWrapper
          title="Listelenecek Sütunlar"
          toggleBtn={<Button leftIcon={<SettingSvg />} variant="secondary" />}
          closeButton={true}
          leftOffset="-280px"
          bottomButtons={
            <div>
              <Button variant="primary">Filtre</Button>
              <Button variant="secondary">Sil</Button>
            </div>
          }
        >
          <SearchContent
            setSelectedColumnKeys={setSelectedColumnKeys}
            selectedColumnKeys={selectedColumnKeys}
            columnOrder={columnOrder}
            setColumnOrder={setColumnOrder}
          />
        </DropdownWrapper>
      </div>
    </div>
  );
};

export default NotificationTableHeader;
