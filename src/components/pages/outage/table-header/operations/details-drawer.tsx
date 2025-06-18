import Table from "@/components/ui/Table/table";
import Tabs from "@/components/ui/tabs/tabs";
import {
  getOutageDetailsColumns,
  outageDetailsTabs,
  outageDetailsUploadData,
  tabFiveColumn as tabFiveColumnConfig,
  tabFiveData,
  tabSixColumn,
  tabSixData,
  tabTwoData,
} from "@/helpers/data/outage";
import { closeDrawer, openDrawer } from "@/store/app/drawer-slice";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import DataDetails from "./details/data-details";
import DetailsUploadTableHeader from "./details/details-upload-table-header";
import { DetailInterruptions } from "./details/detail-interruptions";
import { DetailNotifications } from "./details/detail-notifications";
import { DetailDevices } from "./details/detail-devices";
import { DetailListDocuments } from "./details/detail-list-documents";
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
  console.log("🚀 ~ detailData:", chosenRows);
  const [activeTab, setActiveTab] = useState("data");
  const [selectedRows, setSelectedRows] = useState<number[]>([]);
  const [activeTableData, setActiveTableData] = useState(tabTwoData);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const dispatch = useDispatch();

  const handleRowClick = (rowData: any, type: string) => {
    setActiveTab("data");
    dispatch(closeDrawer());
    dispatch(
      openDrawer({ title: "TBC524", type, id: rowData?.outageNumber, rowData })
    );
    onClose();
  };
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
    console.log("🚀 ~ handleDelete ~ id:", id);
    setIsDeleteModalOpen(true);
  };

  const handleDownload = (id: number) => {
    console.log("Downloading document with ID:", id);
  };
  const columns = getOutageDetailsColumns({
    onDelete: handleDelete,
    onDownload: handleDownload,
  });
  const tabContent: Record<string, { data: any[]; column: any[] }> = {
    // interruptions: {
    //   data: [...tabTwoData],
    //   column: [...tabTwoColumn],
    // },
    // notifications: {
    //   data: [...tabThreeData],
    //   column: [...tabThreeColumn],
    // },
    // devices: {
    //   data: [...tabFourData],
    //   column: [...tabFourColumn],
    // },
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
        <DetailDevices chosenRows={chosenRows[0]} />
      ) : null}
      {activeTab == "documents" ? (
        <DetailListDocuments
          setIsDeleteModalOpen={setIsDeleteModalOpen}
          isDeleteModalOpen={isDeleteModalOpen}
          chosenRows={chosenRows[0]}
          selectedRows={selectedRows}
          handleDelete={handleDelete}
          handleDownload={handleDownload}
        />
      ) : null}
      {activeTab !== "interruptions" &&
      activeTab !== "data" &&
      activeTab !== "devices" &&
      activeTab !== "notifications" ? (
        <Table
          data={tabContent[activeTab]?.data ?? []}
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
      ) : null}
    </div>
  );
};

export default DetailsDrawer;
