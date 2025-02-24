import Table from "@/components/ui/Table/table";
import UsersTableHeader from "./users-table-header";
import {
  settingsUsersTableData,
  userTableColumn,
} from "@/helpers/data/settings";
import { useState } from "react";
interface SettingsUsersTableProps {
  handlebackClick: (section: string) => void;
  setIsDeleteModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  setAddUserModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
}
const UsersTable = ({
  handlebackClick,
  setIsDeleteModalOpen,
  setAddUserModalOpen,
}: SettingsUsersTableProps) => {
  const [selectedRows, setSelectedRows] = useState<number[]>([]);
  const handleEdit = () => setAddUserModalOpen(true);
  const handleDelete = () => setIsDeleteModalOpen(true);
  const selectRowsHandler = (id: number, isAll = false) => {
    if (isAll) {
      if (selectedRows.length === settingsUsersTableData.length) {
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
    setSelectedRows(settingsUsersTableData.map((row) => row.id));
  };
  const deselectAllRows = () => {
    setSelectedRows([]);
  };
  const userColumn = userTableColumn(handleDelete, handleEdit);

  return (
    <Table
      data={settingsUsersTableData}
      columns={userColumn}
      isLoading={false}
      renderLoading={() => <div>Loading...</div>}
      maxHeight="400px"
      headerChildren={
        <UsersTableHeader
          handlebackClick={handlebackClick}
          setIsDeleteModalOpen={setIsDeleteModalOpen}
          setAddUserModalOpen={setAddUserModalOpen}
          selectedRows={selectedRows}
        />
      }
      selectRowsHandler={selectRowsHandler}
      hasCheckbox
      selectedRows={selectedRows}
    />
  );
};

export default UsersTable;
