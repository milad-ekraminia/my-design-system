import { Loader } from "@/components/ui/loader/loader";
import Table from "@/components/ui/Table/table";
import { detailInteruptionTabColumn as detailInteruptionTabColumnConfig } from "@/helpers/data/outage";
import { useOutageDetailCombinedDeductions } from "@/hooks/outage/use-get-detail-drawer";
import { useTableColumns } from "@/hooks/use-table-columns";
import { useState } from "react";

export const DetailInterruptions = ({
  handleRowClick,
  chosenRows,
}: {
  handleRowClick: any;
  chosenRows: any;
}) => {
  const [page, setPage] = useState<number>(0);

  const [pageSize, setPageSize] = useState<number>(10);
  const detailInteruptionColumn =
    detailInteruptionTabColumnConfig(handleRowClick);
  const { data, isLoading, isPending } = useOutageDetailCombinedDeductions({
    page,
    pageSize,
    outageId: chosenRows,
  });
  const handlePageChange = (newPage: number) => {
    setPage(newPage);
  };
   const handlePerPageChange = (newSize: any) => {
     setPageSize(newSize);
   };
  const { columnOrder, setColumnOrder, effectiveColumns } = useTableColumns({
    tableName: "unPlannedOutageDetailInterruptionCOlumns",
    allColumns: detailInteruptionColumn,
  });
  return (
    <div className="detail-interruptions">
      <Table
        data={data?.data?.items ?? []}
        columns={effectiveColumns}
        isLoading={isLoading || isPending}
        renderLoading={() => <Loader />}
        maxHeight="400px"
        totalPagesProp={data?.totalPages}
        setCurrentPage={setPage}
        currentPage={page}
        pageChangeHanlder={handlePageChange}
        columnOrder={columnOrder}
        setColumnOrder={setColumnOrder}
        totalCount={data?.data?.totalCount ?? 0}
        setPageSize={handlePerPageChange}
        pageSize={pageSize}
      />
    </div>
  );
};
