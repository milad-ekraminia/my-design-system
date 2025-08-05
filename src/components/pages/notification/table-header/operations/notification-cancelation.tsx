import SelectInput from "@/components/ui/input/select-input/select-input";
import { TextArea } from "@/components/ui/input/textarea/textarea";
import { cancelationReasonsOptions } from "@/helpers/data/notification";
import { openDrawer } from "@/store/app/drawer-slice";
import { Fragment } from "react";
import { useDispatch } from "react-redux";

interface NotificationCancelationProps {
  selectedRows: number[];
  cancelationStep: number;
  handleCancel: () => void;
  setFormValues: React.Dispatch<
    React.SetStateAction<{ reason: number; description: string }>
  >;
}

const NotificationCancelation = ({
  selectedRows,
  cancelationStep,
  handleCancel,
  setFormValues,
}: NotificationCancelationProps) => {
  const dispatch = useDispatch();

  const handleIdClick = (id: number) => {
    dispatch(
      openDrawer({ title: "TBC524", type: "notification", id, rowData: id })
    );
    handleCancel();
  };

  const handleChange = (key: "reason" | "description", value: string) => {
    setFormValues((prev) => ({ ...prev, [key]: value }));
  };

  const renderNotificationList = () => {
    return (
      <div className="notification-cancelation__description-button-list">
        {selectedRows.map((row, index) => (
          <Fragment key={row}>
            <span
              className="notification-cancelation__description-item-id"
              onClick={() => handleIdClick(row)}
            >
              {row}
            </span>
            {index < selectedRows.length - 1 && <>, </>}
          </Fragment>
        ))}
        <span> numaralı bildirimler iptal edilecektir. Onaylıyor musunuz?</span>
      </div>
    );
  };

  const renderSingleNotification = () => {
    const id = selectedRows[0];
    return (
      <>
        <span
          className="notification-cancelation__description-item-id"
          onClick={() => handleIdClick(id)}
        >
          {id}
        </span>
        <span> numaralı bildirim iptal edilecektir. Onaylıyor musunuz?</span>
      </>
    );
  };

  return (
    <div className="notification-cancelation">
      {cancelationStep === 0 ? (
        <p className="notification-cancelation__description">
          {selectedRows.length > 1
            ? renderNotificationList()
            : renderSingleNotification()}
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
