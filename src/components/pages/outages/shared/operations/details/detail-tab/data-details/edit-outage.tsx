import { NotificationModal } from "@/components/ui/notification/notification-modal/notification-modal";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { editDetailOutageModalSchema } from "@/validations/outage/edit-outage-detail";
import SelectInput from "@/components/ui/input/select-input/select-input";
import { enumToOptions } from "@/helpers/enum-converter";
import {
  OutageCauseTypes,
  OutageReasonTypes,
  OutageSourceTypes,
} from "@/definitions/enum";
import { useTranslation } from "react-i18next";
import { useEditOutageDetail } from "@/hooks/outage/use-edit-outage-detail";
import { useToast } from "@/providers/toast-provider";
import { EditPenSvg } from "@/assets/icons/edit-pen-svg";

type Props = {
  data: any;
  showEdit: boolean;
  setEditShowShowModal: (v: boolean) => void;
  refetch: () => Promise<any>;
};
export const EditOutage = ({
  data,
  showEdit,
  setEditShowShowModal,
  refetch,
}: Props) => {
  console.log("🚀 ~ EditOutage ~ data:", data)
  const { showToast } = useToast();

  const { t } = useTranslation();

  const defaultValues = {
    reason: data?.outageReasonTypeId || "",
    cause: data?.outageCauseTypeId || "",
    source: data?.outageSourceTypeId || "",
  };
  const { control, handleSubmit } = useForm({
    resolver: yupResolver(editDetailOutageModalSchema),
    defaultValues,
  });
  const mutation = useEditOutageDetail();

  const onSubmit = (values: any) => {
    mutation.mutate(
      {
        reason: values?.reason,
        cause: values?.cause,
        source: values?.source,
        outageId: data?.outageId,
      },
      {
        onSuccess: (response) => {
          const { responseStatusCode, responseMessage } = response || {};
          const message = responseMessage || "Bilinmeyen hata";

          if ([600, 601, 602].includes(responseStatusCode)) {
            showToast(message, "error");
            return;
          }

          showToast("İşleminiz başarıyla gerçekleştirilmiştir.", "success");
          refetch?.();

          setEditShowShowModal(false);
        },
        onError: (error: any) => {
          const responseMessage =
            error?.data?.error?.message ?? "İşlem Başarısız";

          showToast(responseMessage, "error");
        },
      }
    );
  };
  return (
    <NotificationModal
      isOpen={showEdit}
      onClose={() => setEditShowShowModal(false)}
      title="Kesinti Düzenle"
      onConfirm={handleSubmit((values) => {
        onSubmit(values);
      })}
      onCancel={() => setEditShowShowModal(false)}
      submitButtonText={"Kaydet"}
      cancelButtonText="İptal Et"
      footerType="confirmationNotif"
      modalSize="md"
      iconStyle={{
        backgroundColor: "var(--utility-brand-100)",
        borderRadius: "var(--radius-full)",
      }}
      icon={<EditPenSvg stroke="var(--border-brand)" />}
    >
      <div className="edit-outage-modal">
        <div className="edit-outage-modal__header">
          <span className="edit-outage-modal__header-label">
            Kesinti Numarası:
          </span>
          <span className="edit-outage-modal__header-value">
            {data?.outageId ?? "-"}
          </span>
        </div>
        <div className="edit-outage-modal__body">
          <Controller
            name="reason"
            control={control}
            render={({ field }) => (
              <SelectInput
                {...field}
                label="Kesinti Neden"
                placeholder="Kesinti Nedeni Seçin"
                options={enumToOptions(OutageReasonTypes).map((o) => ({
                  ...o,
                  displayName: t(`Enum.${o.displayName}`),
                }))}
                selected={field.value}
                setValue={field.onChange}
              />
            )}
          />
          <Controller
            name="cause"
            control={control}
            render={({ field }) => (
              <SelectInput
                {...field}
                label="Kesinti Sebebi"
                placeholder="Kesinti Sebebi Seçin"
                options={enumToOptions(OutageCauseTypes).map((o) => ({
                  ...o,
                  displayName: t(`Enum.${o.displayName}`),
                }))}
                selected={field.value}
                setValue={field.onChange}
              />
            )}
          />
          <Controller
            name="source"
            control={control}
            render={({ field }) => (
              <SelectInput
                {...field}
                label="Kesinti Kaynağı"
                placeholder="Kesinti Kaynağı Seçin"
                options={enumToOptions(OutageSourceTypes).map((o) => ({
                  ...o,
                  displayName: t(`Enum.${o.displayName}`),
                }))}
                selected={field.value}
                setValue={field.onChange}
              />
            )}
          />
        </div>
      </div>
    </NotificationModal>
  );
};
