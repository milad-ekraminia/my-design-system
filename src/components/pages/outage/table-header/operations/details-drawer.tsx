import Table from "@/components/ui/Table/table";
import Tabs from "@/components/ui/tabs/tabs";
import {
  getOutageDetailsColumns,
  outageDetailsTabs,
  outageDetailsUploadData,
  tabFiveColumn as tabFiveColumnConfig,
  tabFiveData,
  tabFourColumn,
  tabFourData,
  tabSixColumn,
  tabSixData,
  tabThreeColumn as tabThreeColumnConfig,
  tabThreeData,
  tabTwoColumn as tabTwoColumnConfig,
  tabTwoData,
} from "@/helpers/data/outage";
import { closeDrawer, openDrawer } from "@/store/app/drawer-slice";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import DataDetails from "./details/data-details";
import DetailsUploadTableHeader from "./details/details-upload-table-header";
interface DetailsDrawerProps {
  onClose: () => void;
  selectedRows: any;
}
const DetailsDrawer = ({
  onClose,
  selectedRows: chosenRows,
}: DetailsDrawerProps) => {
  console.log("🚀 ~ DetailsDrawer ~ chosenRows:", chosenRows);
  const [activeTab, setActiveTab] = useState("data");
  const [selectedRows, setSelectedRows] = useState<number[]>([]);
  const [activeTableData, setActiveTableData] = useState(tabTwoData);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const dispatch = useDispatch();

  const handleRowClick = (rowData: number, type: string) => {
    setActiveTab("data");
    dispatch(closeDrawer());
    dispatch(openDrawer({ title: "TBC524", type, id: rowData }));
    onClose();
  };
  const tabThreeColumn = tabThreeColumnConfig(handleRowClick);
  const tabTwoColumn = tabTwoColumnConfig(handleRowClick);
  const tabFiveColumn = tabFiveColumnConfig(handleRowClick);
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
    setSelectedRows(activeTableData.map((row) => row.id));
  };
  const deselectAllRows = () => {
    setSelectedRows([]);
  };
  const handleDelete = (id: number) => {
    setIsDeleteModalOpen(true);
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
      data: [...tabTwoData],
      column: [...tabTwoColumn],
    },
    notifications: {
      data: [...tabThreeData],
      column: [...tabThreeColumn],
    },
    devices: {
      data: [...tabFourData],
      column: [...tabFourColumn],
    },
    levels: {
      data: [...tabFiveData],
      column: [...tabFiveColumn],
    },
    documents: {
      data: [...outageDetailsUploadData],
      column: [...columns],
    },
    logs: {
      data: [...tabSixData],
      column: [...tabSixColumn],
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
              <DetailsUploadTableHeader
                selectedRows={selectedRows}
                setIsDeleteModalOpen={setIsDeleteModalOpen}
                isDeleteModalOpen={isDeleteModalOpen}
              />
            ) : undefined
          }
        />
      )}
    </div>
  );
};

export default DetailsDrawer;
