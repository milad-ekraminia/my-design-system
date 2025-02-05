import Table from "@/components/ui/Table/table";
import {
  ayarlarRolesTableData,
  createTableColumns,
} from "@/helpers/data/ayarlar";
import RolesTableHeader from "./roles-table-header";

interface AyarlarRolesTableProps {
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
}: AyarlarRolesTableProps) => {
  const handleEdit = () => setRoleModalOpen(true);
  const handleDelete = () => setIsNotifModalOpen(true);

  const ayarlarTableColumn = createTableColumns(handleDelete, handleEdit);

  return (
    <Table
      data={ayarlarRolesTableData}
      columns={ayarlarTableColumn}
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
