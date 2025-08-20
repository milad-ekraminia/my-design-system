import Drawer from "@/components/ui/drawer/drawer";
import Table from "../table";
import { useTableColumns } from "@/hooks/use-table-columns";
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
  isOpen,
  onClose,
}: DrawerProps) => {
  const { columnOrder, setColumnOrder, effectiveColumns } = useTableColumns({
    tableName: "plannedOutageDetailLogs",
    allColumns: columns,
  });
  return (
    <Drawer isOpen={isOpen} onClose={onClose} title="Kesintiye Ata">
      <Table
        data={data}
        columns={effectiveColumns}
        isLoading={false}
        renderLoading={() => <div>Loading...</div>}
        maxHeight="400px"
        columnOrder={columnOrder}
        setColumnOrder={setColumnOrder}
      />
    </Drawer>
  );
};
