import { Loader } from "@/components/ui/loader/loader";
import Table from "@/components/ui/Table/table";
import { tabThreeColumn as tabThreeColumnConfig } from "@/helpers/data/outage";
import { useOutageDetailNotifications } from "@/hooks/outage/use-get-detail-drawer";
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
  const pageSize = 10;
  const tabThreeColumn = tabThreeColumnConfig(handleRowClick, t);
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
      columns={tabThreeColumn}
      isLoading={isLoading || isPending}
      renderLoading={() => <Loader />}
      maxHeight="400px"
      totalPagesProp={data?.totalPages}
      setCurrentPage={setPage}
      currentPage={page}
      pageChangeHanlder={handlePageChange}
    />
  );
};
