import { NotificationModal } from "@/components/ui/notification/notification-modal/notification-modal";
import { useSendApprovedSms } from "@/hooks/outage/planned-outage/use-send-approved-sms";
import { useToast } from "@/providers/toast-provider";
import {  JSX } from "react";

interface SendApprovedSmsProps {
  modalValues?: {
    title: string;
    type: string;
    text?: JSX.Element | null;
    description: string;
    values?:any;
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
  const { showToast } = useToast();
  const sendSmsMutation = useSendApprovedSms();

  const onConfirm = () => {
    sendSmsMutation.mutate(
      {
        list: modalValues?.values?.[1],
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
      disabled={modalValues?.values?.[1]?.length < 1}
      modalSize="md"
    >
      <div className="operation-send-approved-sms-body">
        <div className="operation-send-approved-sms-body__button-list">
          {/* {modalValues?.values?.[1]?.map((row: any, index: any) => (
            <Fragment key={row}>
              <span
                className="operation-send-approved-sms-body__item-id"
                onClick={(e) => {
                  e.stopPropagation();
                  dispatch(
                    openDrawer({
                      title: "TBC524",
                      type: "plannedOutage",
                      id: row,
                      rowData: row,
                    })
                  );
                  onClose();
                }}
              >
                {row}
              </span>
              {index !== modalValues?.values?.[1]?.length - 1 && <>, </>}
            </Fragment>
          ))}
          {` numaralı planlı kesintiyi onayladınız.SMS gönderilsin mi?`} */}
          {modalValues?.text}
        </div>
      </div>
    </NotificationModal>
  );
};
{/* {` numaralı planlı kesintiyi onayladınız.Bu kesintiden 1000 abone etkilenecektir. SMS gönderilsin mi?`} */}
