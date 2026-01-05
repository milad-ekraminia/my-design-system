import { NotificationModal } from "@/components/ui/notification/notification-modal/notification-modal";
import Table from "@/components/ui/Table/table";
import { sendApprovedTableColumns } from "@/helpers/data/outage/planned/send-approved-table";
import { useSendApprovedSms } from "@/hooks/outage/planned-outage/use-send-approved-sms";
import { useTableColumns } from "@/hooks/use-table-columns";
import { useToast } from "@/providers/toast-provider";
import { JSX, useState } from "react";

interface SendApprovedSmsProps {
  modalValues?: {
    title: string;
    type: string;
    text?: JSX.Element | null;
    description: string;
    values?: any;
  };
  isOpen: boolean;
  onClose: () => void;
  title: string;
  onCancel: () => void;
}
export const SendApprovedSms = ({
  modalValues,
  isOpen,
  onClose,
  title,
  onCancel,
}: SendApprovedSmsProps) => {
  const tableName = "send-approved-sms";
  const { showToast } = useToast();
  const sendSmsMutation = useSendApprovedSms();

  const [selectedRows, setSelectedRows] = useState<number[]>(() =>
    Array.isArray(modalValues?.values?.[1]) ? modalValues.values[1] : []
  );

  const selectRowsHandler = (id: number, isAll = false) => {
    if (isAll) {
      if (selectedRows.length === modalValues?.values?.[1]?.length) {
        setSelectedRows([]);
      } else {
        setSelectedRows(modalValues?.values?.[1]?.map((r: any) => r));
      }
      return;
    }

    setSelectedRows((prev) =>
      prev.includes(id) ? prev.filter((rowId) => rowId !== id) : [...prev, id]
    );
  };

  const { columnOrder, setColumnOrder, effectiveColumns } = useTableColumns({
    tableName,
    allColumns: sendApprovedTableColumns,
  });

  const onConfirm = () => {
    sendSmsMutation.mutate(
      {
        list: selectedRows,
      },
      {
        onSuccess: (data) => {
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
  return (
    <NotificationModal
      isOpen={isOpen}
      onClose={onClose}
      title={title}
      onConfirm={onConfirm}
      onCancel={onCancel}
      submitButtonText={"Onayla"}
      cancelButtonText="Vazgeç"
      footerType="confirmationNotif"
      description={modalValues?.description}
      disabled={modalValues?.values?.[1]?.length < 1 || selectedRows?.length < 1}
      modalSize="md"
    >
      <div className="operation-send-approved-sms-body">
        <div className="operation-send-approved-sms-body__button-list">
          <Table
            data={modalValues?.values?.[0]?.items ?? []}
            columns={effectiveColumns}
            idKey={"id"}
            hasPagination={false}
            selectRowsHandler={selectRowsHandler}
            hasCheckbox
            selectedRows={selectedRows}
            columnOrder={columnOrder}
            setColumnOrder={setColumnOrder}
          />

          {/* {modalValues?.text} */}
        </div>
      </div>
    </NotificationModal>
  );
};
