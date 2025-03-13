import Table from "@/components/ui/Table/table";
import {
  settingsRolesTableData,
  createTableColumns,
} from "@/helpers/data/settings";
import RolesTableHeader from "./roles-table-header";
import { useState } from "react";

interface SettingsRolesTableProps {
  handlebackClick: (section: string) => void;
  setIsDeleteModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  setRoleModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  setIsNotifModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  setNotifText: React.Dispatch<React.SetStateAction<string>>;
}

const RolesTable = ({
  handlebackClick,
  setIsDeleteModalOpen,
  setRoleModalOpen,
  setIsNotifModalOpen,
  setNotifText,
}: SettingsRolesTableProps) => {
  const handleEdit = () => {
    setNotifText("Rol eklemek için tıklayınız");
    setRoleModalOpen(true);
  };
  const handleDelete = () => {
    setNotifText("Rol eklemek için tıklayınız");

    setIsNotifModalOpen(true);
  };

  const settingsTableColumn = createTableColumns(handleDelete, handleEdit);
  const [selectedRows, setSelectedRows] = useState<number[]>([]);
  const selectRowsHandler = (id: number, isAll = false) => {
    if (isAll) {
      if (selectedRows.length === settingsRolesTableData.length) {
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
    setSelectedRows(settingsRolesTableData.map((row) => row.id));
  };
  const deselectAllRows = () => {
    setSelectedRows([]);
  };
  return (
    <Table
      data={settingsRolesTableData}
      columns={settingsTableColumn}
      isLoading={false}
      renderLoading={() => <div>Loading...</div>}
      maxHeight="400px"
      headerChildren={
        <RolesTableHeader
          handlebackClick={handlebackClick}
          setIsDeleteModalOpen={setIsDeleteModalOpen}
          handleEdit={handleEdit}
          selectedRows={selectedRows}
          handleDelete={handleDelete}
        />
      }
      selectRowsHandler={selectRowsHandler}
      hasCheckbox
      selectedRows={selectedRows}
    />
  );
};

export default RolesTable;
