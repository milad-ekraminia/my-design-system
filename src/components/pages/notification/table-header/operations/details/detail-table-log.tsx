import { ClearSvg } from "@/assets/icons/clear-svg";
import { Button } from "@/components/ui/button/button";
import { GlobalTableHeader } from "@/components/ui/global-header/global-header";
import Table from "@/components/ui/Table/table";
import { notificationDetailsTableColumn } from "@/helpers/data/notification";
import { useNotificationDetailLogs } from "@/hooks/notifications/use-notification-detail-log";
import { useTableColumns } from "@/hooks/use-table-columns";
import { useTableFilters } from "@/hooks/use-table-filters";
import { useTableLogic } from "@/hooks/use-table-logic";
import { FilterItem } from "@/store/app/filter-slice";
import { useEffect } from "react";

interface DetailTableLog {
  notificationId: number;
}
export const DetailTableLog = ({ notificationId }: DetailTableLog) => {
  const tableName = "notificationDetailsTableLog";

  // --- Filters ---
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
    return useNotificationDetailLogs({
      page,
      pageSize,
      notificationId: notificationId,
      appliedFilters: filters,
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
  // --- Columns ---
  const detailInteruptionColumn = notificationDetailsTableColumn(
    appliedFilters,
    setFilter
  );

  const { columnOrder, setColumnOrder, effectiveColumns } = useTableColumns({
    tableName,
    allColumns: detailInteruptionColumn,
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
    <div className="notification-detail-logs">
      <Table
        data={data?.items ?? []}
        columns={effectiveColumns}
        isLoading={isLoading || isPending}
        headerChildren={
          <GlobalTableHeader
            title="Log"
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
        totalPagesProp={data?.totalPages}
        setCurrentPage={setPage}
        currentPage={page}
        pageChangeHanlder={handlePageChange}
        columnOrder={columnOrder}
        setColumnOrder={setColumnOrder}
        totalCount={data?.totalCount ?? 0}
        setPageSize={handlePerPageChange}
        pageSize={pageSize}
        appliedFilters={appliedFilters}
        onFilterChange={onFilterChange}
        onFilterClear={onFilterClear}
        removeFilterByKey={removeFilterByKey}
      />
    </div>
  );
};
