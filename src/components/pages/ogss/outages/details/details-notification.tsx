import { Loader } from "@/components/ui/loader/loader";
import Table from "@/components/ui/Table/table";
import { notificationTabColumn as notificationTabColumnConfig } from "@/helpers/data/outage-tree-detail";
import { useOutageDetailNotifications } from "@/hooks/outage/use-get-detail-drawer";
import { useTableColumns } from "@/hooks/use-table-columns";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useSelector } from "react-redux";

export const DetailTreeNotifications = ({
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
  const { t } = useTranslation();
  const pageSize = 10;
  const highlightedNodes = useSelector((state: any) => state.highlightedNodes);

  const notificationTabColumn = notificationTabColumnConfig(
    handleRowClick,
    t,
    NodeElementHandler,
    highlightedNodes?.markedNotification
  );
  const { data, isLoading, isPending } = useOutageDetailNotifications({
    page,
    pageSize,
    outageId: clickedNode ? activeOutageId : chosenRows,
  });
  const handlePageChange = (newPage: number) => {
    setPage(newPage);
  };
  const { columnOrder, setColumnOrder, effectiveColumns } = useTableColumns({
    tableName: "ogssDetailTreeNotificationTable",
    allColumns: notificationTabColumn,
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
