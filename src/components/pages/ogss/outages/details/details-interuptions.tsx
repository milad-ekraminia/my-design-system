import { Loader } from "@/components/ui/loader/loader";
import Table from "@/components/ui/Table/table";
import { detailInteruptionColumn as detailInteruptionColumnConfig } from "@/helpers/data/outage-tree-detail";
import { useOutageDetailCombinedDeductions } from "@/hooks/outage/use-get-detail-drawer";
import { useTableColumns } from "@/hooks/use-table-columns";
import { useState } from "react";
import { useSelector } from "react-redux";

export const DetailInterruptions = ({
  handleRowClick,
  chosenRows,
  NodeElementHandler,
  clickedNode,
  activeOutageId,
}: {
  handleRowClick: any;
  chosenRows: any;
  NodeElementHandler: any;
  clickedNode?: boolean;
  activeOutageId: any;
}) => {
  const [page, setPage] = useState<number>(0);
  const highlightedNodes = useSelector((state: any) => state.highlightedNodes);

  const pageSize = 10;
  const detailInteruptionColumn = detailInteruptionColumnConfig(
    handleRowClick,
    NodeElementHandler,
    highlightedNodes?.markedOutage
  );
  const { data, isLoading, isPending } = useOutageDetailCombinedDeductions({
    page,
    pageSize,
    outageId: clickedNode ? activeOutageId : chosenRows,
  });
  const handlePageChange = (newPage: number) => {
    setPage(newPage);
  };
  const { columnOrder, setColumnOrder, effectiveColumns } = useTableColumns({
    tableName: "ogssDetailInterruptionsTable",
    allColumns: detailInteruptionColumn,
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
