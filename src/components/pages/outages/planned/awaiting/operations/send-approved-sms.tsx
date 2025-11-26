import { NotificationModal } from "@/components/ui/notification/notification-modal/notification-modal";
import { useSendApprovedSms } from "@/hooks/outage/planned-outage/use-send-approved-sms";
import { useToast } from "@/providers/toast-provider";
import { openDrawer } from "@/store/app/drawer-slice";
import { Fragment, JSX } from "react";
import { useDispatch } from "react-redux";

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
  const dispatch = useDispatch();

  const onConfirm = () => {
    sendSmsMutation.mutate(
      {
        list: modalValues?.values,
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
      console.log("🚀 ~ SendApprovedSms ~ isOpen:", modalValues);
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
      disabled={modalValues?.values?.length < 1}
      modalSize="md"
    >
      <div className="operation-send-approved-sms-body">
        <div className="operation-send-approved-sms-body__button-list">
          {modalValues?.values?.map((row: any, index: any) => (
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
              {index !== modalValues?.values?.length - 1 && <>, </>}
            </Fragment>
          ))}
          {` numaralı planlı kesintiyi onayladınız.SMS gönderilsin mi?`}
        </div>
      </div>
    </NotificationModal>
  );
};
{/* {` numaralı planlı kesintiyi onayladınız.Bu kesintiden 1000 abone etkilenecektir. SMS gönderilsin mi?`} */}
