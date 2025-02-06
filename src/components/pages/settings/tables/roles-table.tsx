import Table from "@/components/ui/Table/table";
import {
  settingsRolesTableData,
  createTableColumns,
} from "@/helpers/data/settings";
import RolesTableHeader from "./roles-table-header";

interface SettingsRolesTableProps {
  handlebackClick: (section: string) => void;
  setIsDeleteModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  setRoleModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  setIsNotifModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

const RolesTable = ({
  handlebackClick,
  setIsDeleteModalOpen,
  setRoleModalOpen,
  setIsNotifModalOpen,
}: SettingsRolesTableProps) => {
  const handleEdit = () => setRoleModalOpen(true);
  const handleDelete = () => setIsNotifModalOpen(true);

  const settingsTableColumn = createTableColumns(handleDelete, handleEdit);

  return (
    <Table
      data={settingsRolesTableData}
      columns={settingsTableColumn}
      rowBgColor="bg-light"
      headerBgColor="bg-dark"
      headerTextColor="text-white"
      hideHeader={false}
      openmasterdetail={false}
      isLoading={false}
      renderLoading={() => <div>Loading...</div>}
      maxHeight="400px"
      headerChildren={
        <RolesTableHeader
          handlebackClick={handlebackClick}
          setIsDeleteModalOpen={setIsDeleteModalOpen}
          handleEdit={handleEdit}
        />
      }
    />
  );
};

export default RolesTable;
