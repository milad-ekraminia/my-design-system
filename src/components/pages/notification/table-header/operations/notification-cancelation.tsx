import SelectInput from "@/components/ui/input/select-input/select-input";
import { TextArea } from "@/components/ui/input/textarea/textarea";
import { cancelationReasonsOptions } from "@/helpers/data/notification";
import { useNotifcation } from "@/hooks/notifications";
import { openDrawer } from "@/store/app/drawer-slice";
import { Fragment, useEffect } from "react";
import { useDispatch } from "react-redux";
interface NotificationCancelationProps {
  selectedRows: number[];
  cancelationStep: number;
  handleCancel: () => void;
  formValues: { reason: number; description: string };
  setFormValues: React.Dispatch<
    React.SetStateAction<{ reason: number; description: string }>
  >;
  chosenRows: number[];
  setChosenRows: React.Dispatch<React.SetStateAction<number[]>>;
}
const NotificationCancelation = ({
  selectedRows,
  cancelationStep,
  handleCancel,
  setFormValues,
  chosenRows,
  setChosenRows,
}: NotificationCancelationProps) => {
  const dispatch = useDispatch();
  const { data } = useNotifcation();

  const cancellationData = data?.data?.items?.filter((item: any) =>
    selectedRows?.includes(item?.notificationId)
  );

  useEffect(() => {
    if (cancellationData?.length > 0) {
      setChosenRows([
        ...cancellationData.map((row: any) => row?.notificationId),
      ]);
    }
  }, [cancellationData, setChosenRows]);

  const handleIdClick = (id: number) => {
    dispatch(
      openDrawer({ title: "TBC524", type: "notification", id, rowData: id })
    );
    handleCancel();
  };
  const handleChange = (key: "reason" | "description", value: string) => {
    setFormValues((prev) => ({
      ...prev,
      [key]: value,
    }));
  };
  return (
    <div className="notification-cancelation">
      {cancelationStep === 0 ? (
        <p className="notification-cancelation__description">
          {/* Seçtiğiniz{" "} */}

          {selectedRows && selectedRows?.length > 1 ? (
            <div className="notification-cancelation__description-button-list">
              {selectedRows?.map((row, index) => (
                <Fragment key={row}>
                  <span
                    className="notification-cancelation__description-item-id"
                    onClick={() => handleIdClick(row)}
                  >
                    {row}
                  </span>
                  {index !== selectedRows?.length - 1 && <>, </>}
                </Fragment>
              ))}
              {` numaralı bildirimler iptal edilecektir. Onaylıyor musunuz?`}
            </div>
          ) : (
            <>
              <span
                className="notification-cancelation__description-item-id"
                onClick={() => handleIdClick(selectedRows?.[0])}
              >
                {selectedRows?.[0]}
              </span>
              {` numaralı bildirim iptal edilecektir. Onaylıyor musunuz?`}
            </>
          )}
        </p>
      ) : (
        <div className="notification-cancelation__reason">
          <SelectInput
            placeholder="İptal Nedeni seçiniz"
            label="İptal Nedeni"
            options={cancelationReasonsOptions ?? []}
            setValue={(value: string) => handleChange("reason", value)}
          />
          <TextArea
            label="Açıklama"
            placeholder="Metin giriniz."
            textAreaHandler={(e) => handleChange("description", e.target.value)}
          />
        </div>
      )}
    </div>
  );
};

export default NotificationCancelation;
