import Tabs from "@/components/ui/tabs/tabs";
import {
  getOutageDetailsColumns,
  outageColumns,
  outageData,
  outageDetailsTabs,
  outageDetailsUploadData,
} from "@/helpers/data/outage";
import { useState } from "react";
import Table from "@/components/ui/Table/table";
import DetailsUploadTableHeader from "./details/details-upload-table-header";
import DataDetails from "./details/data-details";

const DetailsDrawer = () => {
  const [activeTab, setActiveTab] = useState("data");
  const [selectedRows, setSelectedRows] = useState<number[]>([]);

  const selectRowsHandler = (id: number, isAll = false) => {
    if (isAll) {
      if (selectedRows.length === outageData.length) {
        deselectAllRows();
      } else {
        selectAllRows();
      }
    } else {
      if (selectedRows.includes(id)) {
        setSelectedRows(selectedRows.filter((rowId) => rowId !== id));
      } else {
        setSelectedRows([...selectedRows, id]);
      }
    }
  };
  const selectAllRows = () => {
    setSelectedRows(outageData.map((row) => row.id));
  };
  const deselectAllRows = () => {
    setSelectedRows([]);
  };
  const handleDelete = (id: number) => {
    console.log("Deleting document with ID:", id);
  };

  const handleDownload = (id: number) => {
    console.log("Downloading document with ID:", id);
  };
  const columns = getOutageDetailsColumns({
    onDelete: handleDelete,
    onDownload: handleDownload,
  });
  // todo will add type after api
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const tabContent: Record<string, { data: any[]; column: any[] }> = {
    interruptions: {
      data: [...outageData],
      column: [...outageColumns],
    },
    notifications: {
      data: [...outageData],
      column: [...outageColumns],
    },
    devices: {
      data: [...outageData],
      column: [...outageColumns],
    },
    levels: {
      data: [...outageData],
      column: [...outageColumns],
    },
    documents: {
      data: [...outageDetailsUploadData],
      column: [...columns],
    },
    logs: {
      data: [...outageData],
      column: [...outageColumns],
    },
  };

  return (
    <div className="outage-details-drawer">
      <Tabs
        tabs={outageDetailsTabs}
        activeTab={activeTab}
        onTabClick={setActiveTab}
      />

      {activeTab == "data" ? (
        <DataDetails />
      ) : (
        <Table
          data={tabContent[activeTab]?.data}
          columns={tabContent[activeTab]?.column}
          isLoading={false}
          renderLoading={() => <div>Loading...</div>}
          maxHeight="400px"
          selectRowsHandler={selectRowsHandler}
          hasCheckbox
          selectedRows={selectedRows}
          headerChildren={
            activeTab === "documents" ? (
              <DetailsUploadTableHeader selectedRows={selectedRows} />
            ) : undefined
          }
        />
      )}
    </div>
  );
};

export default DetailsDrawer;
