import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

import SelectInput from "@/components/ui/input/select-input/select-input";
import Drawer from "@/components/ui/drawer/drawer";
import DateInput from "@/components/ui/input/date-input/date-input";
import { useEnergizeInterruption } from "@/hooks/outage/use-energize-interruption";
import { useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/providers/toast-provider";
import { outageCauseTypes, outageReasonTypes } from "@/helpers/data/enums";
import { OutageSourceTypes } from "@/definitions/enum";

const schema = yup.object().shape({
  outageReason: yup.string().required("Kesinti sebebi zorunludur."),
  outageCause: yup.string().required("Kesinti kaynağı zorunludur."),
  outageSource: yup.string().required("Kesintinin nesne türü zorunludur."),
  energizeTime: yup.string().required("Kesinti Bitiş Zamanı zorunludur."),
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
          outageSource: data.outageSource,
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
  };

  const allValues = watch();
  console.log("Form values:", allValues);
  const outageSourceTypeOptions = Object.entries(OutageSourceTypes)
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  .filter(([key, value]) => typeof value === "number")
  .map(([key, value]) => ({
    id: value,
    value: value,
      displayName: key, // you could also make this human readable like "Dağıtım AG"
    }));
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
              onChange={(val: any) => {
                const formatted =
                  typeof val?.format === "function"
                    ? val.format("YYYY-MM-DD")
                    : val;

                field.onChange(formatted);
              }}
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
                value: item.id,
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
                value: item.id,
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
          name="outageSource"
          render={({ field }) => (
            <SelectInput
              placeholder="Kesinti nesne türü seçiniz"
              label="Kesintinin Nesne Türü"
              options={outageSourceTypeOptions}
              setValue={field.onChange}
              selected={field.value}
              error={errors.outageSource?.message}
            />
          )}
        />
      </form>
    </Drawer>
  );
};

export default EnergyDrawer;
