import { Loader } from "@/components/ui/loader/loader";
import Table from "@/components/ui/Table/table";
import { devicesTabColumn } from "@/helpers/data/outage";
import { useOutageDetailDevices } from "@/hooks/outage/use-get-detail-drawer";
import { useTableColumns } from "@/hooks/use-table-columns";
import { useState } from "react";
import { useSelector } from "react-redux";

export const DetailDevices = ({
  chosenRows,
  ompId = "",
}: {
  chosenRows: any;
  ompId?: any;
}) => {
  const { rowData } = useSelector((state: any) => state?.drawer);
  const [page, setPage] = useState<number>(0);
  const [pageSize, setPageSize] = useState<number>(10);
  const { data, isLoading, isPending } = useOutageDetailDevices({
    page,
    pageSize,
    outageId: chosenRows,
    OmpId: rowData ? rowData?.ompId : ompId,
  });
  const handlePageChange = (newPage: number) => {
    setPage(newPage);
  };
  const handlePerPageChange = (newSize: any) => {
    setPageSize(newSize);
  };
  const { columnOrder, setColumnOrder, effectiveColumns } = useTableColumns({
    tableName: "unPlannedOutageDetailDevicesTable",
    allColumns: devicesTabColumn,
  });
  return (
    <div className="detail-devices">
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
