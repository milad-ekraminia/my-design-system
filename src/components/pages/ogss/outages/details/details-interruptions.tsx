import { ClearSvg } from "@/assets/icons/clear-svg";
import { Button } from "@/components/ui/button/button";
import { GlobalTableHeader } from "@/components/ui/global-header/global-header";
import { Loader } from "@/components/ui/loader/loader";
import Table from "@/components/ui/Table/table";
import { detailInteruptionColumn as detailInteruptionColumnConfig } from "@/helpers/data/outage-tree-detail";
import { useOutageDetailCombinedDeductions } from "@/hooks/outage/use-get-detail-drawer";
import { useTableColumns } from "@/hooks/use-table-columns";
import { useTableFilters } from "@/hooks/use-table-filters";
import { useTableLogic } from "@/hooks/use-table-logic";
import { FilterItem } from "@/store/app/filter-slice";
import { useEffect } from "react";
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

  const tableName = "ogssDetailInterruptionsTable";
  const highlightedNodes = useSelector((state: any) => state.highlightedNodes);
  const {
    filters: appliedFilters,
    setFilter: onFilterChange,
    removeFilterByKey,
    clearFilters: onFilterClear,
    setRefetchCallback,
  } = useTableFilters(tableName);

  // --- Table logic ---
  function useFetchOutageDetailCombinedDeductions(
    page: number,
    pageSize: number,
    filters: FilterItem[]
  ) {
    return useOutageDetailCombinedDeductions({
      page,
      pageSize,
      appliedFilters: filters,
      outageId: clickedNode ? activeOutageId : chosenRows,
    });
  }

  const {
    data,
    isLoading,
    isPending,
    refetch,
    page,
    setPage,
    pageSize,
    setPageSize,
    setFilter,
    clearAllFilters,
  } = useTableLogic({
    removeFilterByKey,
    onFilterClear,
    appliedFilters,
    fetchHook: useFetchOutageDetailCombinedDeductions,
    getRowId: (item: any) => item.id,
    tableName
  });
  const detailInterruptionColumn = detailInteruptionColumnConfig(
    handleRowClick,
    NodeElementHandler,
    highlightedNodes?.markedOutage,
    appliedFilters,
    setFilter
  );

  const { columnOrder, setColumnOrder, effectiveColumns } = useTableColumns({
    tableName,
    allColumns: detailInterruptionColumn,
  });

  useEffect(() => {
    setRefetchCallback(refetch);
  }, [refetch]);

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
    refetch();
  };

  const handlePerPageChange = (newSize: any) => {
    setPageSize(newSize);
  };


  return (
    <div className="ogss-detail-tables">
      <Table
        data={data?.items ?? []}
        columns={effectiveColumns}
        isLoading={isLoading || isPending}
        renderLoading={() => <Loader />}
        maxHeight="600px"
        totalPagesProp={data?.totalPages}
        setCurrentPage={setPage}
        currentPage={page}
        columnOrder={columnOrder}
        setColumnOrder={setColumnOrder}
        totalCount={data?.totalCount ?? 0}
        appliedFilters={appliedFilters}
        onFilterChange={onFilterChange}
        onFilterClear={onFilterClear}
        removeFilterByKey={removeFilterByKey}
        pageChangeHanlder={handlePageChange}
        setPageSize={handlePerPageChange}
        pageSize={pageSize}
           headerChildren={
                  <GlobalTableHeader
                    title="BİRLEŞTİRİLMİŞ KESİNTİLER"
                    actions={
                      <>
                        {appliedFilters?.length > 0 ? (
                          <Button
                            variant="secondary-color"
                            onClick={clearAllFilters}
                            leftIcon={
                              <ClearSvg
                                stroke={
                                  appliedFilters?.length < 1 ? "#98A2B3" : undefined
                                }
                              />
                            }
                            disabled={appliedFilters?.length < 1}
                          >
                            {appliedFilters?.length < 1 ? "" : "Tüm Filtreleri Temizle"}
                          </Button>
                        ) : null}
                      </>
                    }
                  />
                }
      />
    </div>
  );
};
