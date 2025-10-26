import { ReactNode, useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { openDrawer } from "@/store/app/drawer-slice";
import Tabs from "@/components/ui/tabs/tabs";
import Table from "@/components/ui/Table/table";
import { useTableColumns } from "@/hooks/use-table-columns";

import DataDetails from "./details/detail-tab/data-details";
import { DetailInterruptions } from "./details/detail-interruptions";
import { DetailNotifications } from "./details/detail-notifications";
import { DetailDevices } from "./details/detail-devices";
import { DetailListDocuments } from "./details/documents-tab/detail-list-documents";
import { DetailLogs } from "./details/detail-logs";

interface TabsType {
  title: string | number;
  value: string | number;
  id: number;
  icon?: ReactNode;
}

interface DetailsDrawerProps {
  onClose: () => void;
  selectedRows: any[];
  detailData?: any;
  isDetailLoading?: boolean;

  // 🔑 Shared customization
  drawerType: "outage" | "plannedOutage";
  tabs: TabsType[];
  tableName: string;
  stepsTabColumnConfig?: (handleRowClick: any) => any[];
  disableTabSwitch?: boolean;
}

const SharedDetailsDrawer = ({
  onClose,
  selectedRows: chosenRows,
  detailData,
  isDetailLoading,
  drawerType,
  tabs,
  tableName,
  stepsTabColumnConfig,
  disableTabSwitch = false,
}: DetailsDrawerProps) => {
  const [activeTab, setActiveTab] = useState("data");
  const [selectedRows, setSelectedRows] = useState<number[]>([]);
  const [activeTableData, setActiveTableData] = useState<any>([]);
  const dispatch = useDispatch();

  // Shared row click handler
  const handleRowClick = (id: any, rowData: any) => {
    setActiveTab("data");
    onClose();
    dispatch(openDrawer({ title: "TBC524", type: drawerType, id, rowData }));
  };

  // Tab-specific column setup
  const stepsTabColumn = stepsTabColumnConfig?.(handleRowClick) ?? [];

  const tabContent: Record<string, { data: any[]; column: any[] }> = {
    levels: { data: [], column: stepsTabColumn },
  };

  useEffect(() => {
    setActiveTableData(tabContent[activeTab]?.data ?? []);
    setSelectedRows([]); // reset selection on tab change
  }, [activeTab]);

  const selectRowsHandler = (id: number, isAll = false) => {
    if (isAll) {
      if (selectedRows.length === activeTableData.length) {
        setSelectedRows([]);
      } else {
        setSelectedRows(activeTableData.map((row: any) => row.id));
      }
    } else {
      if (selectedRows.includes(id)) {
        setSelectedRows(selectedRows.filter((rowId) => rowId !== id));
      } else {
        setSelectedRows([...selectedRows, id]);
      }
    }
  };

  const { columnOrder, setColumnOrder, effectiveColumns } = useTableColumns({
    tableName,
    allColumns: tabContent[activeTab]?.column ?? [],
  });

  return (
    <div className="details-drawer">
      <Tabs
        tabs={tabs}
        activeTab={activeTab}
        onTabClick={disableTabSwitch ? () => {} : setActiveTab}
      />

      {activeTab === "data" && (
        <DataDetails
          data={detailData}
          isDetailLoading={isDetailLoading}
          drawerType={drawerType}
        />
      )}
      {activeTab === "interruptions" && (
        <DetailInterruptions
          chosenRows={chosenRows[0]}
          handleRowClick={handleRowClick}
        />
      )}
      {activeTab === "notifications" && (
        <DetailNotifications
          chosenRows={chosenRows[0]}
          handleRowClick={handleRowClick}
        />
      )}
      {activeTab === "devices" && (
        <DetailDevices chosenRows={chosenRows[0]} ompId={detailData?.ompId} />
      )}
      {activeTab === "documents" && (
        <DetailListDocuments chosenRows={chosenRows[0]} />
      )}
      {activeTab === "logs" && <DetailLogs chosenRows={chosenRows[0]} />}
      {activeTab === "levels" && (
        <div className="detail-levels">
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
        </div>
      )}
    </div>
  );
};

export default SharedDetailsDrawer;
