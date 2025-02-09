import Drawer from "@/components/ui/drawer/drawer";
import Table from "@/components/ui/Table/table";
interface DrawerProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  data: any;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  columns: any;
}

export const DrawerTable = ({
  data,
  columns,
  title,
  isOpen,
  onClose,
}: DrawerProps) => {
  return (
    <Drawer isOpen={isOpen} onClose={onClose} title="Kesintiye Ata">
      <Table
        title={title}
        data={data}
        columns={columns}
        rowBgColor="bg-light"
        headerBgColor="bg-dark"
        headerTextColor="text-white"
        hideHeader={false}
        openmasterdetail={false}
        isLoading={false}
        renderLoading={() => <div>Loading...</div>}
        maxHeight="400px"
        showButtons={false}
      />
    </Drawer>
  );
};
