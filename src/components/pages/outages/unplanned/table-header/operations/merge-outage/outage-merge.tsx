import Table from "@/components/ui/Table/table";
import { useMergeOutage } from "@/hooks/outage/unPlanned-outage/use-merge-outage";
import { useTableColumns } from "@/hooks/use-table-columns";
import { useToast } from "@/providers/toast-provider";
import { useQueryClient } from "@tanstack/react-query";
import { JSX } from "react";
import { outageMergeTableColumns as outageColumnsConfig } from "@/helpers/data/outage";
import { openDrawer } from "@/store/app/drawer-slice";
import { useDispatch } from "react-redux";
import Modal from "@/components/ui/modal-wrapper/modal-wrapper";
import { Button } from "@/components/ui/button/button";

interface OutageMergeProps {
  selectedRows: number[];
  outageData: any;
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
}
export const OutageMerge = ({
  selectedRows,
  modalValues,
  outageData,
  isOpen,
  onClose,
  title,
  onCancel,
  invalidateKeys,
}: OutageMergeProps) => {
  console.log("🚀 ~ OutageMerge ~ modalValues:", modalValues, title);
  const { showToast } = useToast();
  const queryClient = useQueryClient();
  const dispatch = useDispatch();

  const tableName = "OutageMergeTable";
  const tableRows = selectedRows?.map((selectedRow) => {
    return outageData?.find((item: any) => item?.outageId == selectedRow);
  });
  const mergeOutageMutation = useMergeOutage();

  const onConfirm = () => {
    mergeOutageMutation.mutate(
      {
        list: selectedRows,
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
  const handleTableRowClick = (rowData: any) => {
    const type = "outage";
    dispatch(
      openDrawer({
        title: "TBC524",
        type,
        id: rowData?.outageId,
        rowData,
      })
    );
    // onCancel();
  };
  const outageColumns = outageColumnsConfig(handleTableRowClick);
  const { columnOrder, setColumnOrder, effectiveColumns } = useTableColumns({
    tableName,
    allColumns: outageColumns,
  });
              console.log("🚀 ~ OutageMerge ~ effectiveColumns:", effectiveColumns)
  return (
    // <NotificationModal
    //   isOpen={isOpen}
    //   onClose={onClose}
    //   title={title}
    //   onConfirm={onConfirm}
    //   onCancel={onCancel}
    //   submitButtonText={"Uygun Olan Kesintileri Arşivle"}
    //   cancelButtonText="Vazgeç"
    //   footerType="confirmationNotif"
    //   description={modalValues?.description}
    //   modalSize="md"
    // >
    <Modal modalSize="md" onClose={onClose} isOpen={isOpen} zIndex={999}>
      <div className="merge-outages-modal">
        <div className="merge-outages-modal__header">
          <span>Birleştirilen Kesintiler</span>
        </div>
        <div className="merge-outages-modal__body">
          <div className="table-container">
            <Table
              data={tableRows ?? []}
              columns={effectiveColumns ?? []}
              isLoading={false}
              hasPagination={false}
              columnOrder={columnOrder}
              setColumnOrder={setColumnOrder}
            />
          </div>
        </div>
        <div className="merge-outages-modal__footer">
          <Button variant="secondary" onClick={onCancel}>
            Vazgeç
          </Button>
          <Button variant="primary" onClick={onConfirm}>
            Onayla
          </Button>
        </div>
      </div>
    </Modal>
  );
};
