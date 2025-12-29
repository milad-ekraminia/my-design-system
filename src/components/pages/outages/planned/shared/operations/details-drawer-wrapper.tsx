import Drawer from "@/components/ui/drawer/drawer";
import { usePlannedOutageDetail } from "@/hooks/outage/planned-outage/use-get-detail-drawer";
import SharedDetailsDrawer from "@/components/pages/outages/shared/operations/shared-detail-drawer";
import { outageDetailsTabs } from "@/helpers/data/outage";
import { useEffect } from "react";
import { useToast } from "@/providers/toast-provider";
interface OperationsSectionProps {
  selectedRows: number[];
  isDrawerOpen: boolean;
  closeDrawer: () => void;
}
export const DetailDrawerWrapper = ({
  selectedRows,
  isDrawerOpen,
  closeDrawer,
}: OperationsSectionProps) => {
  const { showToast } = useToast();
  const { data, isLoading, isPending, refetch, isError, error, isFetching } =
    usePlannedOutageDetail({
      plannedOutageId: selectedRows[0],
      forceEnabled: isDrawerOpen,
    });
  useEffect(() => {
    if (isError && !isFetching) {
      showToast(error.message, "error");
    }
  }, [isError, isFetching]);
  return (
    <Drawer
      isOpen={isDrawerOpen}
      onClose={() => {
        closeDrawer();
      }}
      title={
        isLoading
          ? "yükleniyor..."
          : data?.stationName ?? data?.data?.stationName ?? "-"
      }
      hasFooter={false}
      size={"lg"}
      closeBtnText={undefined}
      submitBtnText={undefined}
    >
      <SharedDetailsDrawer
        onClose={closeDrawer}
        detailData={data}
        isDetailLoading={isLoading || isPending}
        selectedRows={selectedRows}
        drawerType="plannedOutage"
        tabs={outageDetailsTabs}
        refetchOutageDetail={refetch}
      />
    </Drawer>
  );
};
