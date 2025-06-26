import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

import SelectInput from "@/components/ui/input/select-input/select-input";
import { energySelectOptions } from "@/helpers/data/outage";
import Drawer from "@/components/ui/drawer/drawer";
import { TextArea } from "@/components/ui/input/textarea/textarea";
import DateInput from "@/components/ui/input/date-input/date-input";
import { useEnergizeInterruption } from "@/hooks/outage/use-energize-interruption";
import { useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/providers/toast-provider";
import { outageCauseTypes, outageReasonTypes } from "@/helpers/data/enums";

const schema = yup.object().shape({
  outageReason: yup.string().required("Kesinti sebebi zorunludur."),
  outageCause: yup.string().required("Kesinti kaynağı zorunludur."),
  object: yup.string().required("Kesintinin nesne türü zorunludur."),
  energizeTime: yup.date().required("Kesinti Bitiş Zamanı zorunludur."),
  description: yup.string().required("Kesinti Nedeni zorunludur."),
});

const EnergyDrawer = ({
  isDrawerOpen,
  setIsDrawerOpen,
  drawerValues,
  selectedRows,
  outageData,
}: {
  isDrawerOpen: boolean;
  setIsDrawerOpen: (value: boolean) => void;
  drawerValues: any;
  selectedRows: any;
  outageData: any;
}) => {
  const queryClient = useQueryClient();
  const { showToast } = useToast();

  const chosenData = outageData?.find(
    (item: any) => selectedRows[0] == item.outageID
  );
  const energizeInterruption = useEnergizeInterruption();
  const {
    control,
    handleSubmit,
    formState: { errors },
    reset,
    watch,
  } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = (data: any) => {
    console.log("Valid data:", data);
    energizeInterruption.mutate(
      {
        outageId: chosenData?.outageID,
        formData: {
          energizeTime: data.energizeTime,
          outageReason: data.outageReason,
          outageCause: data.outageCause,
          object: data.object,
          description: data.description,
        },
      },
      {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: ["outages"] });
          showToast("İşleminiz başarıyla gerçekleştirilmiştir.", "success");
          reset();
          setIsDrawerOpen(false);
        },
        onError: () => {
          showToast("İşlem Başarısız", "error");
        },
      }
    );
    // handle drawer form submission
  };

  const allValues = watch();
  console.log("Form values:", allValues);

  return (
    <Drawer
      isOpen={isDrawerOpen}
      onClose={() => {
        reset();
        setIsDrawerOpen(false);
      }}
      title={drawerValues?.title}
      hasFooter={true}
      size={"md"}
      closeBtnText={"Vazgeç "}
      submitBtnText={"Enerji Ver"}
      onSubmit={handleSubmit(onSubmit)}
    >
      <form className="energy-drawer" onSubmit={handleSubmit(onSubmit)}>
        <Controller
          control={control}
          name="energizeTime"
          render={({ field }) => (
            <DateInput
              label="Kesinti Bitiş Zamanı"
              dateFormat="YYYY/MM/DD"
              hasTime={false}
              value={field.value}
              onChange={field.onChange}
              error={errors.energizeTime?.message}
            />
          )}
        />

        <Controller
          control={control}
          name="outageReason"
          render={({ field }) => (
            <SelectInput
              placeholder="Kesinti sebebi seçiniz"
              label="Kesinti Sebebi"
              options={outageReasonTypes?.map((item) => ({
                id: item.id,
                value: item.tr,
                displayName: item.tr,
              }))}
              setValue={field.onChange}
              selected={field.value}
              error={errors.outageReason?.message}
            />
          )}
        />

        <Controller
          control={control}
          name="outageCause"
          render={({ field }) => (
            <SelectInput
              placeholder="Kesinti kaynağı seçiniz"
              label="Kesinti Kaynağı"
              options={outageCauseTypes?.map((item) => ({
                id: item.id,
                value: item.tr,
                displayName: item.tr,
              }))}
              setValue={field.onChange}
              selected={field.value}
              error={errors.outageCause?.message}
            />
          )}
        />

        <Controller
          control={control}
          name="object"
          render={({ field }) => (
            <SelectInput
              placeholder="Kesinti nesne türü seçiniz"
              label="Kesintinin Nesne Türü"
              options={energySelectOptions?.object}
              setValue={field.onChange}
              selected={field.value}
              error={errors.object?.message}
            />
          )}
        />

        <Controller
          control={control}
          name="description"
          render={({ field }) => (
            <TextArea
              {...field}
              label="Kesinti Nedeni"
              placeholder="Metin giriniz"
              error={errors.description?.message}
            />
          )}
        />
      </form>
    </Drawer>
  );
};

export default EnergyDrawer;
