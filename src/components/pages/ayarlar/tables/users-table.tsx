import Table from "@/components/ui/Table/table";
import UsersTableHeader from "./users-table-header";
import { ayarlarUsersTableData, UserTableColumn } from "@/helpers/data/ayarlar";
interface AyarlarUsersTableProps {
  handlebackClick: (section: string) => void;
  setIsDeleteModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  setAddUserModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
}
const UsersTable = ({
  handlebackClick,
  setIsDeleteModalOpen,
  setAddUserModalOpen,
}: AyarlarUsersTableProps) => {
  return (
    <Table
      data={ayarlarUsersTableData}
      columns={UserTableColumn}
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
