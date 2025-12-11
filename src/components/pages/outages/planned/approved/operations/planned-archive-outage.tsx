import { JSX, useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { openDrawer } from "@/store/app/drawer-slice";
import { NotificationModal } from "@/components/ui/notification/notification-modal/notification-modal";
import Table from "@/components/ui/Table/table";
import { outageArchiveTableColumns as outageColumnsConfig } from "@/helpers/data/outage";
import { useTranslation } from "react-i18next";
import { useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/providers/toast-provider";
import { useTableColumns } from "@/hooks/use-table-columns";
import { usePlannedArchiveOutage } from "@/hooks/outage/planned-outage";
import { useGetArchiveData } from "@/hooks/outage/planned-outage/use-get-archive-data";
import { Loader } from "@/components/ui/loader/loader";

interface ArchiveProps {
  selectedRows: number[];
  modalValues?: {
    title: string;
    type: string;
    text?: JSX.Element | null;
    description: string;
  };
  isOpen: boolean;
  onClose: () => void;
  title: string;
  onCancel: () => void;
  invalidateKeys: string[][];
  tableName: string;
}
export const PlannedArchiveOutage = ({
  selectedRows,
  modalValues,
  isOpen,
  onClose,
  title,
  onCancel,
  invalidateKeys,
  tableName,
}: ArchiveProps) => {
  const queryClient = useQueryClient();
  const { showToast } = useToast();
  const dispatch = useDispatch();
  const { t } = useTranslation();
  const { data, isLoading } = useGetArchiveData({
    plannedOutageIds: selectedRows,
    forceEnabled: isOpen,
  });
  const tableRows = data?.data?.items
  const outageRow = (id: any) => {
    const outageId = tableRows?.find((item: any) => {
      return item["outageId"] == id;
    });
    return outageId;
  };
  const handleTableRowClick = (rowData: any) => {
    const type = "outage";
    dispatch(
      openDrawer({
        title: "TBC524",
        type,
        id: rowData['outageId'],
        rowData,
      })
    );
    onCancel();
  };
  const plannedOutageMutation = usePlannedArchiveOutage();
  const archiveMutation = plannedOutageMutation;

  const onConfirm = () => {
    archiveMutation.mutate(
      {
        list: selectedArchiveRows,
      },
      {
        onSuccess: (data) => {
          invalidateKeys.forEach((key) =>
            queryClient.invalidateQueries({ queryKey: key })
          );
          const { responseMessage, responseStatusCode } = data ?? {};
          if (responseStatusCode === 600) {
            showToast(responseMessage, "success");
          } else {
            showToast("İşleminiz başarıyla gerçekleştirilmiştir.", "success");
          }
          onClose();
        },
        onError: (error: any) => {
          const responseMessage =
            error?.response?.data?.responseMessage ?? "İşlem Başarısız"; // Fallback message

          showToast(responseMessage, "error");
          onClose();
        },
      }
    );
  };

  const [selectedArchiveRows, setSelectedArchiveRows] = useState<number[]>(
    () =>
      tableRows
        ?.filter(
          (item:any) => !!item?.reason && !!item?.cause && !!item?.outageSource
        )
        ?.map((item:any) => item["outageId"]) ?? []
  );

  const selectRowsHandler = (id: number, isAll = false) => {
    const rowData = outageRow(id);

    const rows = tableRows?.filter((item:any) => {
      if (!item?.reason || !item?.cause || !item?.outageSource) {
        return;
      } else {
        return item;
      }
    });

    if (isAll) {
      if (selectedArchiveRows?.length === rows.length) {
        deselectAllRows();
      } else {
        selectAllRows();
      }
    } else {
      if (!rowData?.reason || !rowData?.cause || !rowData?.outageSource) {
        return;
      }
      if (selectedArchiveRows?.includes(id)) {
        setSelectedArchiveRows(
          selectedArchiveRows?.filter((rowId) => rowId !== id)
        );
      } else {
        setSelectedArchiveRows([...selectedArchiveRows, id]);
      }
    }
  };

  const selectAllRows = () => {
    const rows = tableRows?.filter((item:any) => {
      if (item?.reason && item?.cause && item?.outageSource) {
        return item;
      }
    });
    setSelectedArchiveRows(rows?.map((row: any) => row["outageId"]));
  };

  const deselectAllRows = () => {
    setSelectedArchiveRows([]);
  };
  const outageColumns = outageColumnsConfig(handleTableRowClick, t);
  const { columnOrder, setColumnOrder, effectiveColumns } = useTableColumns({
    tableName,
    allColumns: outageColumns,
  });
  useEffect(() => {
    if (!isOpen) return; // only when modal is open (optional)
    if (!tableRows?.length) return; // nothing loaded yet
    if (selectedArchiveRows?.length) return; // don't override user selections
selectAllRows()
  }, [tableRows, isOpen, selectedArchiveRows.length]);

  return (
    <NotificationModal
      isOpen={isOpen}
      onClose={onClose}
      title={title}
      onConfirm={onConfirm}
      onCancel={onCancel}
      submitButtonText={"Uygun Olan Kesintileri Arşivle"}
      cancelButtonText="Vazgeç"
      footerType="confirmationNotif"
      description={modalValues?.description}
      disabled={!selectedArchiveRows[0] || selectedArchiveRows?.length < 1}
      modalSize="md"
    >
      <div className="archive-outage-wrapper">
        <Table
          data={tableRows ?? []}
          columns={effectiveColumns}
          idKey={"outageId"}
          hasPagination={false}
          selectRowsHandler={selectRowsHandler}
          hasCheckbox
          selectedRows={selectedArchiveRows}
          columnOrder={columnOrder}
          setColumnOrder={setColumnOrder}
          isLoading={isLoading}
          renderLoading={() => <Loader />}
        />
      </div>
    </NotificationModal>
  );
};
