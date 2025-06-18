import { Loader } from "@/components/ui/loader/loader";
import Table from "@/components/ui/Table/table";
import { getOutageDetailsColumns } from "@/helpers/data/outage";
import { useOutageDetailListDocuments } from "@/hooks/outage/use-get-detail-drawer";
import { useState } from "react";
import DetailsUploadTableHeader from "./details-upload-table-header";

export const DetailListDocuments = ({
  chosenRows,
  selectedRows,
  setIsDeleteModalOpen,
  isDeleteModalOpen,
  handleDownload,
  handleDelete,
}: {
  chosenRows: any;
  selectedRows: any;
  setIsDeleteModalOpen: any;
  isDeleteModalOpen: any;
  handleDownload: any;
  handleDelete: any;
}) => {
  const [page, setPage] = useState<number>(0);

  const pageSize = 10;
  const columns = getOutageDetailsColumns({
    onDelete: handleDelete,
    onDownload: handleDownload,
  });
  const { data, isLoading, isPending } = useOutageDetailListDocuments({
    page,
    pageSize,
    outageId: chosenRows,
  });
  console.log("🚀 ~ dawefswewfta:", data);
  const handlePageChange = (newPage: number) => {
    setPage(newPage);
  };
  return (
    <Table
      data={data?.data?.items ?? []}
      columns={columns}
      isLoading={isLoading || isPending}
      renderLoading={() => <Loader />}
      maxHeight="400px"
      totalPagesProp={data?.totalPages}
      setCurrentPage={setPage}
      currentPage={page}
      headerChildren={
        <DetailsUploadTableHeader
          selectedRows={selectedRows}
          setIsDeleteModalOpen={setIsDeleteModalOpen}
          isDeleteModalOpen={isDeleteModalOpen}
        />
      }
      pageChangeHanlder={handlePageChange}
    />
  );
};
