import { Loader } from "@/components/ui/loader/loader";
import Table from "@/components/ui/Table/table";
import { notificationTabColumn as notificationTabColumnConfig } from "@/helpers/data/outage";
import { useOutageDetailNotifications } from "@/hooks/outage/use-get-detail-drawer";
import { useTableColumns } from "@/hooks/use-table-columns";
import { useState } from "react";
import { useTranslation } from "react-i18next";

export const DetailNotifications = ({
  handleRowClick,
  chosenRows,
}: {
  handleRowClick: any;
  chosenRows: any;
}) => {
  const [page, setPage] = useState<number>(0);
  const { t } = useTranslation();
  const [pageSize, setPageSize] = useState<number>(10);
  const notificationTabColumn = notificationTabColumnConfig(handleRowClick, t);
  const { data, isLoading, isPending } = useOutageDetailNotifications({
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
    tableName: "unPlannedOutageDetailNotificationCOlumnss",
    allColumns: notificationTabColumn,
  });
  return (
    <div className="detail-notifications">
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
