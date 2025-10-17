import Table from "@/components/ui/Table/table";
import Tabs from "@/components/ui/tabs/tabs";
import {
  outageDetailsTabs,
  stepsTabColumn as stepsTabColumnConfig,
} from "@/helpers/data/outage";
import { openDrawer } from "@/store/app/drawer-slice";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import DataDetails from "./details/data-details";
import { DetailInterruptions } from "./details/detail-interruptions";
import { DetailNotifications } from "./details/detail-notifications";
import { DetailDevices } from "./details/detail-devices";
import { DetailListDocuments } from "./details/detail-list-documents";
import { DetailLogs } from "./details/detail-logs";
import { useTableColumns } from "@/hooks/use-table-columns";
interface DetailsDrawerProps {
  onClose: () => void;
  selectedRows: any;
  detailData?: any;
  isDetailLoading?: boolean;
}
const DetailsDrawer = ({
  onClose,
  selectedRows: chosenRows,
  detailData,
  isDetailLoading,
}: DetailsDrawerProps) => {
  const [activeTab, setActiveTab] = useState("data");
  const [selectedRows, setSelectedRows] = useState<number[]>([]);
  const [activeTableData, setActiveTableData] = useState<any>([]);
  const dispatch = useDispatch();

  const handleRowClick = (id: any, rowData: any, type: string) => {
    setActiveTab("data");
    onClose();
    dispatch(openDrawer({ title: "TBC524", type, id, rowData }));
  };
  const stepsTabColumn = stepsTabColumnConfig(handleRowClick);
  useEffect(() => {
    setActiveTableData(tabContent[activeTab]?.data);
    deselectAllRows();
  }, [activeTab]);

  const selectRowsHandler = (id: number, isAll = false) => {
    if (isAll) {
      if (selectedRows?.length === activeTableData.length) {
        deselectAllRows();
      } else {
        selectAllRows();
      }
    } else {
      if (selectedRows?.includes(id)) {
        setSelectedRows(selectedRows?.filter((rowId) => rowId !== id));
      } else {
        setSelectedRows([...selectedRows, id]);
      }
    }
  };
  const selectAllRows = () => {
    setSelectedRows(activeTableData.map((row: any) => row.id));
  };
  const deselectAllRows = () => {
    setSelectedRows([]);
  };

  const tabContent: Record<string, { data: any[]; column: any[] }> = {
    levels: {
      data: [],
      column: [...stepsTabColumn],
    },
  };
  const { columnOrder, setColumnOrder, effectiveColumns } = useTableColumns({
    tableName: "unPlannedOutageDetailDrawer",
    allColumns: tabContent[activeTab]?.column,
  });
  return (
    <div className="outage-details-drawer">
      <Tabs
        tabs={outageDetailsTabs}
        activeTab={activeTab}
        onTabClick={setActiveTab}
      />

      {activeTab == "data" ? (
        <DataDetails data={detailData} isDetailLoading={isDetailLoading} />
      ) : null}
      {activeTab == "interruptions" ? (
        <DetailInterruptions
          chosenRows={chosenRows[0]}
          handleRowClick={handleRowClick}
        />
      ) : null}
      {activeTab == "notifications" ? (
        <DetailNotifications
          chosenRows={chosenRows[0]}
          handleRowClick={handleRowClick}
        />
      ) : null}
      {activeTab == "devices" ? (
        <DetailDevices chosenRows={chosenRows[0]} ompId={detailData?.ompId} />
      ) : null}
      {activeTab == "levels" ? (
        <Table
          data={tabContent[activeTab]?.data ?? []}
          columns={effectiveColumns}
          isLoading={false}
          maxHeight="400px"
          selectRowsHandler={selectRowsHandler}
          hasCheckbox
          selectedRows={selectedRows}
          columnOrder={columnOrder}
          setColumnOrder={setColumnOrder}
        />
      ) : null}
      {activeTab == "documents" ? (
        <DetailListDocuments chosenRows={chosenRows[0]} />
      ) : null}
      {activeTab == "logs" ? <DetailLogs chosenRows={chosenRows[0]} /> : null}
    </div>
  );
};

export default DetailsDrawer;
