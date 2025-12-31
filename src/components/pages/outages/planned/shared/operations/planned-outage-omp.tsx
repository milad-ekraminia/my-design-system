import { TableAlertSvg } from "@/assets/icons/table-alert-svg";
import DateInput from "@/components/ui/input/date-input/date-input";
import { Input } from "@/components/ui/input/Input";
import SelectInput from "@/components/ui/input/select-input/select-input";
import { TextArea } from "@/components/ui/input/textarea/textarea";
import { Loader } from "@/components/ui/loader/loader";
import { PlannedReasonTypes } from "@/definitions/enum";
import { enumToOptions } from "@/helpers/enum-converter";
import { useCbsDetail } from "@/hooks/use-cbs-detail";
import { Controller } from "react-hook-form";
import { useTranslation } from "react-i18next";

export const PlannedOutageOmp = ({
  control,
  errors,
  watch,
}: {
  errors: any;
  control: any;
  watch: any;
}) => {
  const { t } = useTranslation();
  const cbsId = watch(`cbsId`);

  const { data: cbsDetail, isLoading: isCbsDetailLoading } = useCbsDetail({
    cbsId: cbsId,
    enabled: !!cbsId, // only while drawer open
  });
  return (
    <div className="outage-drawer-forms-cotainer__content-omp">
      <Controller
        name="cbsId"
        control={control}
        render={({ field }) => (
          <Input
            {...field}
            label="CBS ID"
            placeholder="CBS ID giriniz"
            value={field.value}
            error={errors?.cbsId?.message}
            required={true}
          />
        )}
      />
      <div className="outage-drawer-forms-cotainer__content-adress-dates">
        <Controller
          name="startDateTime"
          control={control}
          render={({ field }) => (
            <DateInput
              {...field}
              dateFormat="YYYY/MM/DD HH:mm:ss"
              hasTime={true}
              label="Planlanan Başlangıç Zamanı"
              value={field.value}
              onChange={(dateStr: string) => field.onChange(dateStr)}
              error={errors?.startDateTime?.message}
              required={true}
            />
          )}
        />
        <Controller
          name="endDateTime"
          control={control}
          render={({ field }) => (
            <DateInput
              {...field}
              dateFormat="YYYY/MM/DD HH:mm:ss"
              hasTime={true}
              label="Planlanan Bitiş Zamanı"
              value={field.value}
              onChange={(dateStr: string) => field.onChange(dateStr)}
              error={errors?.endDateTime?.message}
              required={true}
            />
          )}
        />
      </div>
      <Controller
        name="reason"
        control={control}
        render={({ field }) => (
          <SelectInput
            {...field}
            placeholder="Kesinti nedenini seçiniz"
            label="Planlı Kesinti Nedeni"
            selected={field.value}
            setValue={(val: any) => field.onChange(val)}
            error={errors.reason?.message}
            options={enumToOptions(PlannedReasonTypes).map((o) => ({
              ...o,
              displayName: t(`Enum.${o.displayName}`),
            }))}
            required={true}
          />
        )}
      />
      <Controller
        name="description"
        control={control}
        render={({ field }) => (
          <TextArea
            {...field}
            label="Açıklama"
            placeholder="Metin giriniz"
            value={field.value}
            textAreaHandler={field.onChange}
            error={errors.description?.message}
            required={true}
          />
        )}
      />{" "}
      {cbsId ? (
        <div className="info">
          {isCbsDetailLoading ? (
            <Loader />
          ) : (
            <>
              <div className="info__icon">
                <TableAlertSvg />
              </div>
              <div className="info__text">
                <span>Şebekenin Son Versiyonuna Göre;</span>
                <span>
                  -‍Etkilenen Abone Sayısı:
                  {cbsDetail?.responseList[0]?.totalInstallationCount ?? 0}
                </span>
                <span>
                  -Etkilenen Kofre Sayısı:
                  {cbsDetail?.responseList[0]?.totalKofreCount ?? 0}
                </span>
              </div>
            </>
          )}
        </div>
      ) : null}
    </div>
  );
};
