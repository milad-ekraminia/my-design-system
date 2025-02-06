import Table from "@/components/ui/Table/table";
import UsersTableHeader from "./users-table-header";
import {
  settingsUsersTableData,
  userTableColumn,
} from "@/helpers/data/settings";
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
  return (
    <Table
      data={settingsUsersTableData}
      columns={userTableColumn}
      rowBgColor="bg-light"
      headerBgColor="bg-dark"
      headerTextColor="text-white"
      hideHeader={false}
      openmasterdetail={false}
      isLoading={false}
      renderLoading={() => <div>Loading...</div>}
      maxHeight="400px"
      headerChildren={
        <UsersTableHeader
          handlebackClick={handlebackClick}
          setIsDeleteModalOpen={setIsDeleteModalOpen}
          setAddUserModalOpen={setAddUserModalOpen}
        />
      }
    />
  );
};

export default UsersTable;
