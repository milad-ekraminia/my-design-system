import { Loader } from "@/components/ui/loader/loader";
import Table from "@/components/ui/Table/table";
import { devicesTabColumn as devicesTabColumnConfig } from "@/helpers/data/outage-tree-detail";
import { useOutageDetailDevices } from "@/hooks/outage/use-get-detail-drawer";
import { useTableColumns } from "@/hooks/use-table-columns";
import { useState } from "react";
import { useSelector } from "react-redux";

export const DetailTreeDevices = ({
  chosenRows,
  NodeElementHandler,
  clickedNode,
  activeOutageId,
}: {
  chosenRows: any;
  NodeElementHandler: any;
  clickedNode?: boolean;
  activeOutageId: any;
}) => {
  const { rowData } = useSelector((state: any) => state.drawer);
  const [page, setPage] = useState<number>(0);
  const pageSize = 10;
  const { data, isLoading, isPending } = useOutageDetailDevices({
    page,
    pageSize,
    outageId: clickedNode ? activeOutageId : chosenRows,
    OmpId: clickedNode ? chosenRows : rowData?.ompId,
  });
  const handlePageChange = (newPage: number) => {
    setPage(newPage);
  };
  const highlightedNodes = useSelector((state: any) => state.highlightedNodes);
  const devicesTabColumn = devicesTabColumnConfig(
    NodeElementHandler,
    highlightedNodes?.markedDevice
  );
  const { columnOrder, setColumnOrder, effectiveColumns } = useTableColumns({
    tableName: "ogssDetailTreeDevices",
    allColumns: devicesTabColumn,
  });
  return (
        <div className="ogss-detail-tables">

    <Table
      data={data?.data?.items ?? []}
      columns={effectiveColumns}
      isLoading={isLoading || isPending}
      renderLoading={() => <Loader />}
      maxHeight="600px"
      totalPagesProp={data?.totalPages}
      setCurrentPage={setPage}
      currentPage={page}
      pageChangeHanlder={handlePageChange}
      columnOrder={columnOrder}
      setColumnOrder={setColumnOrder}
      totalCount={data?.data?.totalCount ?? 0}
    />
    </div>
  );
};
