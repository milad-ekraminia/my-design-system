import { TableAlertSvg } from "@/assets/icons/table-alert-svg";
import DateInput from "@/components/ui/input/date-input/date-input";
import { Input } from "@/components/ui/input/Input";
import SelectInput from "@/components/ui/input/select-input/select-input";
import { TextArea } from "@/components/ui/input/textarea/textarea";
import { PlannedReasonTypes } from "@/definitions/enum";
import { enumToOptions } from "@/helpers/enum-converter";
import { Controller } from "react-hook-form";
import { useTranslation } from "react-i18next";

export const PlannedOutageAddress = ({
  control,
  errors,
  cities,
  districts,
  neighbourhoods,
  fullAddressData,
  city,
  district,
  neighborhood,
  autoFill,
  ompData,
  chosenStationId,
  isCitiesLoading,
  isDistrictsLoading,
  isneighbourhoodsLoading,
  isFullAddressLoading,
  isOmpDataLoading,
}: {
  errors: any;
  control: any;
  cities: any;
  districts: any;
  neighbourhoods: any;
  fullAddressData: any;
  city: any;
  district: any;
  neighborhood: any;
  autoFill: any;
  ompData: any;
  chosenStationId: any;
  isCitiesLoading: any;
  isDistrictsLoading: any;
  isneighbourhoodsLoading: any;
  isFullAddressLoading: any;
  isOmpDataLoading: any;
}) => {
  const { t } = useTranslation();

  return (
    <div className="outage-drawer-forms-cotainer__content-adress">
      <Controller
        name="city"
        control={control}
        render={({ field }) => (
          <SelectInput
            {...field}
            label="İl"
            placeholder="İl seçiniz"
            options={
              cities?.map((item: any) => ({
                displayName: item?.cityName,
                value: item?.cityCode,
                id: item?.cityCode,
              })) ?? []
            }
            selected={field.value}
            setValue={field.onChange}
            error={errors.city?.message}
            disabled={autoFill}
            isLoading={isCitiesLoading}
          />
        )}
      />
      {/* District */}
      <Controller
        name="district"
        control={control}
        render={({ field }) => (
          <SelectInput
            {...field}
            label="İlçe"
            placeholder="İlçe seçiniz"
            options={
              districts?.map((item: any) => ({
                displayName: item?.districtName,
                value: item?.districtCode,
                id: item?.districtCode,
              })) ?? []
            }
            selected={field.value}
            setValue={field.onChange}
            error={errors.district?.message}
            disabled={!city || autoFill}
            isLoading={isDistrictsLoading}
          />
        )}
      />
      {/* Neighborhood */}
      <Controller
        name="neighborhood"
        control={control}
        render={({ field }) => (
          <SelectInput
            {...field}
            label="Mahalle"
            placeholder="Mahalle seçiniz"
            options={
              neighbourhoods?.map((item: any) => ({
                displayName: item?.neighbourhoodName,
                value: item?.neighbourhoodCode,
                id: item?.neighbourhoodCode,
              })) ?? []
            }
            selected={field.value}
            setValue={field.onChange}
            error={errors.neighborhood?.message}
            disabled={!city || !district || autoFill}
            isLoading={isneighbourhoodsLoading}
          />
        )}
      />
      <Controller
        name="stationId"
        control={control}
        render={({ field }) => (
          <SelectInput
            {...field}
            label="İstasyon"
            placeholder="İstasyon giriniz"
            options={
              fullAddressData?.map((item: any) => ({
                displayName: item?.stationName,
                value: item?.stationId,
                id: item?.stationId,
              })) ?? []
            }
            selected={field.value}
            setValue={field.onChange}
            error={errors.stationId?.message}
            disabled={!city || !district || !neighborhood}
            isLoading={isFullAddressLoading}
          />
        )}
      />
      <Controller
        name="cbsId"
        control={control}
        render={({ field }) => (
          <SelectInput
            {...field}
            placeholder="Hücre seçiniz"
            label="Kesinti Noktaları"
            options={
              ompData?.map((item: any) => ({
                displayName: item?.ompName,
                value: item?.cbsid,
                id: item?.cbsid,
              })) ?? []
            }
            selected={field.value}
            setValue={(val: any) => field.onChange(val)}
            disabled={ompData?.length < 1 || !chosenStationId}
            error={errors.cbsId?.message}
            isLoading={isOmpDataLoading}
          />
        )}
      />
      <Controller
        name="cbsId"
        control={control}
        render={({ field }) => (
          <Input
            {...field}
            readOnly
            label="CBS ID"
            placeholder="CBS ID giriniz"
            value={field.value}
            error={errors.cbsId?.message}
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
              dateFormat="YYYY/MM/DD HH:mm"
              hasTime={true}
              label="Planlanan Başlangıç Zamanı"
              value={field.value}
              onChange={(dateStr: string) => field.onChange(dateStr)}
            />
          )}
        />
        <Controller
          name="endDateTime"
          control={control}
          render={({ field }) => (
            <DateInput
              {...field}
              dateFormat="YYYY/MM/DD HH:mm"
              hasTime={true}
              label="Planlanan Bitiş Zamanı"
              value={field.value}
              onChange={(dateStr: string) => field.onChange(dateStr)}
            />
          )}
        />
        {/* <DateInput
                  dateFormat="YYYY/MM/DD HH:mm"
                  hasTime={true}
                  label="Planlanan Başlangıç Zamanı"
                  value={stageFormData[activeStage]?.startDate ?? ""}
                  onChange={(dateStr: string) =>
                    handleStageInputChange(activeStage, "startDate", dateStr)
                  }
                />
                <DateInput
                  dateFormat="YYYY/MM/DD HH:mm"
                  hasTime={true}
                  label="Planlanan Bitiş Zamanı"
                  value={stageFormData[activeStage]?.endDate ?? ""}
                  onChange={(dateStr: string) =>
                    handleStageInputChange(activeStage, "endDate", dateStr)
                  }
                /> */}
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
          />
        )}
      />
      <div className="info">
        <div className="info__icon">
          <TableAlertSvg />
        </div>
        <div className="info__text">
          <span>Şebekenin Son Versiyonuna Göre;</span>
          <span>-‍Etkilenen Abone Sayısı: 490</span>
          <span>-Etkilenen Kofre Sayısı:120</span>
        </div>
      </div>
    </div>
  );
};
