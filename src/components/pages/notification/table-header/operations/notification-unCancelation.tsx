import { TextArea } from "@/components/ui/input/textarea/textarea";
import { NotificationModal } from "@/components/ui/notification/notification-modal/notification-modal";

import { openDrawer } from "@/store/app/drawer-slice";
import { Fragment } from "react";
import { Controller } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";

interface NotificationCancelationProps {
  selectedRows: number[];
  cancelationStep: number;
  handleCancel: () => void;
  control: any;
  errors: any;
  isModalOpen: boolean;
  handleCloseModal: () => void;
  handleConfirm: (args: {
    chosenRows: number[];
    formValues?: { reason?: number; description?: string };
    onSuccess?: any;
  }) => void;
}

const NotificationUnCancelation = ({
  selectedRows,
  cancelationStep,
  handleCancel,
  isModalOpen,
  handleCloseModal,
  handleConfirm,
}: NotificationCancelationProps) => {
  const dispatch = useDispatch();
  const { isOpen } = useSelector((state: any) => state?.drawer);
  const handleIdClick = (id: number) => {
    if (!isOpen) {
      dispatch(
        openDrawer({ title: "TBC524", type: "notification", id, rowData: id })
      );
      handleCancel();
    }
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
        <span>
          {" "}
          numaralı bildirim iptalden geri alınacaktır. Onaylıyor musunuz?
        </span>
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
        <span>
          numaralı bildirim iptalden geri alınacaktır. Onaylıyor musunuz?
        </span>
      </>
    );
  };
  const schema = yup.object({
    description: yup.string().required("Açıklama zorunludur"),
  });

  const {
    control,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      description: "",
    },
  });
  return (
    <NotificationModal
      isOpen={isModalOpen}
      onClose={handleCloseModal}
      title={"Bildirimi İptalden Geri Al"}
      onConfirm={
        cancelationStep === 0
          ? () =>
              handleConfirm({
                chosenRows: selectedRows,
                formValues: undefined,
              }) // just move to step 1
          : handleSubmit((values) => {
              handleConfirm({
                chosenRows: selectedRows,
                formValues: values as {
                  description: string;
                },
                onSuccess: () => {
                  reset({
                    description: "",
                  });
                },
              });
            })
      }
      onCancel={handleCancel}
      submitButtonText="Bildirimi İptalden Geri Al"
      cancelButtonText="Vazgeç"
      footerType="confirmationNotif"
      modalSize="md"
    >
      <div className="notification-cancelation">
        {cancelationStep === 0 ? (
          <p className="notification-cancelation__description">
            {selectedRows.length > 1
              ? renderNotificationList()
              : renderSingleNotification()}
          </p>
        ) : (
          <div className="notification-cancelation__reason">
            <Controller
              name="description"
              control={control}
              render={({ field }) => (
                <TextArea
                  {...field}
                  label="Açıklama"
                  placeholder="Metin giriniz."
                  error={errors.description?.message}
                  required={true}
                />
              )}
            />
          </div>
        )}
      </div>
    </NotificationModal>
  );
};

export default NotificationUnCancelation;
