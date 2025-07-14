import { DownloadSvg } from "@/assets/icons/download-svg";
import { SettingSvg } from "@/assets/icons/setting-svg";
import { Button } from "@/components/ui/button/button";
import { DropdownWrapper } from "@/components/ui/dropdown/dropdown-wrapper/drop-down-wrapper";
import SearchContent from "./search-content";
import { AwaitingOutageOperations } from "./operations/awaiting-outage-operations";
import { ApprovedOutageOperations } from "./operations/approved-outage-operations";
interface OutageTableHeaderProps {
  selectedRows: number[];
  selectedColumnKeys: string[];
  setSelectedColumnKeys: React.Dispatch<React.SetStateAction<string[]>>;
  columnOrder: string[];
  setColumnOrder: React.Dispatch<React.SetStateAction<string[]>>;
  outageData: any;
  onFilterClear: any;
  title: string;
  direction: any;
  outageColumns: any;
  type: any;
  tableName: any;
}
const OutageTableHeader = ({
  selectedRows,
  setSelectedColumnKeys,
  selectedColumnKeys,
  columnOrder,
  setColumnOrder,
  outageData,
  onFilterClear,
  title,
  direction,
  outageColumns,
  type,
  tableName,
}: OutageTableHeaderProps) => {
  console.log("🚀 ~ columnOrder:", columnOrder);
  return (
    <div className="table-wrapper__header">
      <span className="table-wrapper__header-title">{title}</span>

      <div className="table-wrapper__header-actions">
        <Button variant="tertiary" onClick={onFilterClear}>
          Tüm Filtreleri Temizle
        </Button>
        {type == "awaiting" ? (
          <AwaitingOutageOperations
            selectedRows={selectedRows}
            outageData={outageData}
          />
        ) : (
          <ApprovedOutageOperations
            selectedRows={selectedRows}
            outageData={outageData}
          />
        )}
        <Button onClick={() => {}} leftIcon={<DownloadSvg />}>
          <span>Dışa Aktar</span>
        </Button>
        <DropdownWrapper
          title="Listelenecek Sütunlar"
          toggleBtn={<Button leftIcon={<SettingSvg />} variant="secondary" />}
          closeButton={true}
          leftOffset="-280px"
          direction={direction}
        >
          <SearchContent
            setSelectedColumnKeys={setSelectedColumnKeys}
            selectedColumnKeys={selectedColumnKeys}
            columnOrder={columnOrder}
            setColumnOrder={setColumnOrder}
            outageColumns={outageColumns}
            tableName={tableName}
          />
        </DropdownWrapper>
      </div>
    </div>
  );
};

export default OutageTableHeader;
