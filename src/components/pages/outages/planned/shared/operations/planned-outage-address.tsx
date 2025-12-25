import { TableAlertSvg } from "@/assets/icons/table-alert-svg";
import DateInput from "@/components/ui/input/date-input/date-input";
import { Input } from "@/components/ui/input/Input";
import SelectInput from "@/components/ui/input/select-input/select-input";
import { TextArea } from "@/components/ui/input/textarea/textarea";
import { Loader } from "@/components/ui/loader/loader";
import { PlannedReasonTypes } from "@/definitions/enum";
import { enumToOptions } from "@/helpers/enum-converter";
import {
  useDistrictsAddressData,
  useFullAddresses,
  useNeighborhoodsAddresses,
  useOmpAddresses,
} from "@/hooks/notifications/use-get-address";
import { useCbsDetail } from "@/hooks/use-cbs-detail";
import { Controller } from "react-hook-form";
import { useTranslation } from "react-i18next";

export const PlannedOutageAddress = ({
  control,
  errors,
  cities,
  autoFill,
  chosenStationId,
  isCitiesLoading,
  watch,
  index,
  setValue,
}: {
  errors: any;
  control: any;
  cities: any;
  autoFill: any;
  chosenStationId: any;
  isCitiesLoading: any;
  watch: any;
  index: any;
  setValue: any;
}) => {
  const { t } = useTranslation();
  const city = watch(`stages.${index}.city`);
  const district = watch(`stages.${index}.district`);
  const neighborhood = watch(`stages.${index}.neighborhood`);
  const stationId = watch(`stages.${index}.stationId`);
  const cbsId = watch(`stages.${index}.cbsId`);

  const { data: districts, isLoading: isDistrictsLoading } =
    useDistrictsAddressData({ cityId: city || "" });
  const { data: neighbourhoods, isLoading: isNeighbourhoodsLoading } =
    useNeighborhoodsAddresses({
      cityId: city || "",
      districtID: district || "",
    });
  const { data: fullAddressData, isLoading: isFullAddressLoading } =
    useFullAddresses({
      cityId: city || "",
      districtID: district || "",
      neighbourhood: neighborhood || "",
    });
  const { data: ompData, isLoading: isOmpDataLoading } = useOmpAddresses({
    cityId: city || "",
    districtID: district || "",
    neighbourhood: neighborhood || "",
    stationId: stationId || "",
  });
  const { data: cbsDetail, isLoading: isCbsDetailLoading } = useCbsDetail({
    cbsId: cbsId,
    enabled: !!cbsId, // only while drawer open
  });
  return (
    <div className="outage-drawer-forms-cotainer__content-adress">
      <Controller
        name={`stages.${index}.city`} // ✅ use nested field name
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
            setValue={(val: any) => {
              field.onChange(val);
              cities?.find((item: any) => {
                setValue(`stages.${index}.cityName`, item?.cityName);
              });
            }}
            error={errors?.city?.message}
            disabled={autoFill}
            isLoading={isCitiesLoading}
            required={true}
          />
        )}
      />
      {/* District */}
      <Controller
        name={`stages.${index}.district`}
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
            setValue={(val: any) => {
              field.onChange(val);
              districts?.find((item: any) => {
                setValue(`stages.${index}.districtName`, item?.districtName);
              });
            }}
            error={errors?.district?.message}
            disabled={!city || autoFill}
            isLoading={isDistrictsLoading}
            required={true}
          />
        )}
      />
      {/* Neighborhood */}
      <Controller
        name={`stages.${index}.neighborhood`}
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
            setValue={(val: any) => {
              field.onChange(val);
              neighbourhoods?.find((item: any) => {
                setValue(
                  `stages.${index}.neighborhoodName`,
                  item?.neighbourhoodName
                );
              });
            }}
            error={errors?.neighborhood?.message}
            disabled={!city || !district || autoFill}
            isLoading={isNeighbourhoodsLoading}
            required={true}
          />
        )}
      />
      <Controller
        name={`stages.${index}.stationId`}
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
            error={errors?.stationId?.message}
            disabled={!city || !district || !neighborhood}
            isLoading={isFullAddressLoading}
            required={true}
          />
        )}
      />
      <Controller
        name={`stages.${index}.cbsId`}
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
            error={errors?.cbsId?.message}
            isLoading={isOmpDataLoading}
            required={true}
          />
        )}
      />
      <Controller
        name={`stages.${index}.cbsId`}
        control={control}
        render={({ field }) => (
          <Input
            {...field}
            readOnly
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
          name={`stages.${index}.startDateTime`}
          control={control}
          render={({ field }) => (
            <DateInput
              {...field}
              dateFormat="YYYY/MM/DD HH:mm:ss"
              hasTime={true}
              label="Planlanan Başlangıç Zamanı"
              value={field.value}
              onChange={(dateStr: any) => {
                field.onChange(dateStr?.format("YYYY-MM-DD HH:mm:ss"));
              }}
              error={errors?.startDateTime?.message}
              required={true}
            />
          )}
        />
        <Controller
          name={`stages.${index}.endDateTime`}
          control={control}
          render={({ field }) => (
            <DateInput
              {...field}
              dateFormat="YYYY/MM/DD HH:mm:ss"
              hasTime={true}
              label="Planlanan Bitiş Zamanı"
              value={field.value}
              onChange={(dateStr: any) => {
                field.onChange(dateStr?.format("YYYY-MM-DD HH:mm:ss"));
              }}
              error={errors?.endDateTime?.message}
              required={true}
            />
          )}
        />
      </div>
      <Controller
        name={`stages.${index}.reason`}
        control={control}
        render={({ field }) => (
          <SelectInput
            {...field}
            placeholder="Kesinti nedenini seçiniz"
            label="Planlı Kesinti Nedeni"
            selected={field.value}
            setValue={(val: any) => field.onChange(val)}
            error={errors?.reason?.message}
            options={enumToOptions(PlannedReasonTypes).map((o) => ({
              ...o,
              displayName: t(`Enum.${o.displayName}`),
            }))}
            required={true}
          />
        )}
      />

      <Controller
        name={`stages.${index}.description`}
        control={control}
        render={({ field }) => (
          <TextArea
            {...field}
            label="Açıklama"
            placeholder="Metin giriniz"
            value={field.value}
            textAreaHandler={field.onChange}
            error={errors?.description?.message}
          />
        )}
      />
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
