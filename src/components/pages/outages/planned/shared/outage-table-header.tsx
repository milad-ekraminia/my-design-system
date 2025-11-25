import { DownloadSvg } from "@/assets/icons/download-svg";
import { SettingSvg } from "@/assets/icons/setting-svg";
import { Button } from "@/components/ui/button/button";
import { DropdownWrapper } from "@/components/ui/dropdown/dropdown-wrapper/drop-down-wrapper";
import { AwaitingOutageOperations } from "../awaiting/operations/awaiting-outage-operations";
import { ApprovedOutageOperations } from "../approved/operations/approved-outage-operations";
import { ColumnSelector } from "@/components/ui/Table/columns-selector/columns-selector";
import { ClearSvg } from "@/assets/icons/clear-svg";
interface OutageTableHeaderProps {
  selectedRows: number[];
  selectedColumnKeys: string[];
  setSelectedColumnKeys: React.Dispatch<React.SetStateAction<string[]>>;
  columnOrder: string[];
  setColumnOrder: React.Dispatch<React.SetStateAction<string[]>>;
  outageData: any;
  onFilterClear: any;
  direction: any;
  outageColumns: any;
  type: any;
  appliedFilters: any;
  awaitingShowOperations?: boolean;
  approvedShowOperations?: boolean;
}
const OutageTableHeader = ({
  selectedRows,
  setSelectedColumnKeys,
  selectedColumnKeys,
  columnOrder,
  setColumnOrder,
  outageData,
  onFilterClear,
  direction,
  outageColumns,
  type,
  appliedFilters,
  awaitingShowOperations=true,
  approvedShowOperations=true,
}: OutageTableHeaderProps) => {
  return (
    <>
      {appliedFilters?.length > 0 ? (
        <Button
          variant="secondary-color"
          onClick={onFilterClear}
          leftIcon={
            <ClearSvg
              stroke={appliedFilters?.length < 1 ? "#98A2B3" : undefined}
            />
          }
          disabled={appliedFilters?.length < 1}
        >
          {appliedFilters?.length < 1 ? "" : "Tüm Filtreleri Temizle"}
        </Button>
      ) : null}
      {type == "awaiting"
        ? awaitingShowOperations && (
            <AwaitingOutageOperations
              selectedRows={selectedRows}
              outageData={outageData}
            />
          )
        : approvedShowOperations && (
            <ApprovedOutageOperations
              selectedRows={selectedRows}
              outageData={outageData}
            />
          )}
      <Button
        variant="secondary"
        onClick={() => {}}
        leftIcon={<DownloadSvg stroke="#344054" />}
      />
      <DropdownWrapper
        title="Listelenecek Sütunlar"
        toggleBtn={<Button leftIcon={<SettingSvg />} variant="secondary" />}
        closeButton={true}
        leftOffset="-280px"
        direction={direction}
      >
        <ColumnSelector
          columns={outageColumns}
          selectedKeys={selectedColumnKeys}
          setSelectedKeys={setSelectedColumnKeys}
          columnOrder={columnOrder}
          setColumnOrder={setColumnOrder}
        />
      </DropdownWrapper>
    </>
  );
};

export default OutageTableHeader;
