import { Loader } from "@/components/ui/loader/loader";
import Table from "@/components/ui/Table/table";
import { notificationTabColumn as notificationTabColumnConfig } from "@/helpers/data/outage-tree-detail";
import { useOutageDetailNotifications } from "@/hooks/outage/use-get-detail-drawer";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useSelector } from "react-redux";

export const DetailTreeNotifications = ({
  handleRowClick,
  chosenRows,
  NodeElementHandler,
}: {
  handleRowClick: any;
  chosenRows: any;
  NodeElementHandler: any;
}) => {
  const [page, setPage] = useState<number>(0);
  const { t } = useTranslation();
  const pageSize = 10;
    const highlightedNodes = useSelector(
      (state: any) => state.highlightedNodes
    );

  const notificationTabColumn = notificationTabColumnConfig(
    handleRowClick,
    t,
    NodeElementHandler,
    highlightedNodes?.markedNotification
  );
  const { data, isLoading, isPending } = useOutageDetailNotifications({
    page,
    pageSize,
    outageId: chosenRows,
  });
  const handlePageChange = (newPage: number) => {
    setPage(newPage);
  };
  return (
    <Table
      data={data?.data?.items ?? []}
      columns={notificationTabColumn}
      isLoading={isLoading || isPending}
      renderLoading={() => <Loader />}
      maxHeight="600px"
      totalPagesProp={data?.totalPages}
      setCurrentPage={setPage}
      currentPage={page}
      pageChangeHanlder={handlePageChange}
    />
  );
};
