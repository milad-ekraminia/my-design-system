import { AddPlusSvg } from "@/assets/icons/add-plus-svg";
import { CircledWarningSvg } from "@/assets/icons/circled-warning-svg";
import { TableAlertSvg } from "@/assets/icons/table-alert-svg";
import { Button } from "@/components/ui/button/button";
import Drawer from "@/components/ui/drawer/drawer";
import DateInput from "@/components/ui/input/date-input/date-input";
import { Input } from "@/components/ui/input/Input";
import SelectInput from "@/components/ui/input/select-input/select-input";
import { TextArea } from "@/components/ui/input/textarea/textarea";
import Tabs from "@/components/ui/tabs/tabs";
import { PlannedReasonTypes } from "@/definitions/enum";
import { enumToOptions } from "@/helpers/enum-converter";
import {
  useCreatePlannedOutage,
  useStationIdFromCbsId,
} from "@/hooks/notifications";
import {
  useCityAddressData,
  useDistrictsAddressData,
  useFullAddresses,
  useNeighborhoodsAddresses,
  useOmpAddresses,
} from "@/hooks/notifications/use-get-address";
import { useDetailLocation } from "@/hooks/outage/use-detail-location";
import { useToast } from "@/providers/toast-provider";
import { plannedOutageSchema } from "@/validations/notifications/drawer-forms";
import { yupResolver } from "@hookform/resolvers/yup";
import { useQueryClient } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import * as yup from "yup";

interface DrawerProps {
  isOpen: boolean;
  onClose: () => void;
  drawerValues: {
    title: string;
    type: string;
  };
  data: any;
  selectedRows: any;
}
type DrawerFormValues = {
  city: string;
  district: string;
  neighborhood: string;
  stationId: string | number;
  cbsId: string;
  startDateTime: string;
  endDateTime: string;
  reason: string;
  description: string;
};
export const DrawerForms = ({
  isOpen,
  onClose,
  drawerValues,
  data,
  selectedRows,
}: DrawerProps) => {
  const [activeStage, setActiveStage] = useState(0);
  const [stageFormData, setStageFormData] = useState<
    Record<
      number,
      {
        city: string;
        district: string;
        neighborhood: string;
        stationId: string;
        ompId: string;
        cbsId: string;
        reason: string;
        startDate: string;
        endDate: string;
        description: string;
      }
    >
  >({});
  const [activeTab, setActiveTab] = useState("Address");
  const [autoFill, setAutoFill] = useState(false);
  const [stages, setStages] = useState([{ id: 0, title: "1. Kademe" }]);

  const stageHandler = () => {
    setStages((prev) => {
      const nextId = prev.length;
      return [...prev, { id: nextId, title: `${nextId + 1}. Kademe` }];
    });
  };
  const handleStageInputChange = (
    stageId: number,
    field: string,
    value: string
  ) => {
    setStageFormData((prev) => ({
      ...prev,
      [stageId]: {
        ...prev[stageId],
        [field]: value,
      },
    }));
  };
  type DrawerFormValues = yup.InferType<typeof plannedOutageSchema>;

  const defaultValues: DrawerFormValues = {
    city: "",
    district: "",
    neighborhood: "",
    stationId: "",
    cbsId: "",
    startDateTime: "",
    endDateTime: "",
    reason: "",
    description: "",
  };
  const {
    control,
    handleSubmit,
    watch,
    reset,
    setValue,
    formState: { errors },
  } = useForm<DrawerFormValues>({
    resolver: yupResolver(plannedOutageSchema),
    defaultValues,
  });
  console.log("🚀 ~ errors:", errors)
  const city = watch("city");
  const district = watch("district");
  const neighborhood = watch("neighborhood");
  const chosenStationId = watch("stationId");
  const cbsId = watch("cbsId");

  const { data: cities, isLoading: isCitiesLoading } = useCityAddressData();
  const { data: districts, isLoading: isDistrictsLoading } =
    useDistrictsAddressData({ cityId: city });
  const { data: neighbourhoods, isLoading: isneighbourhoodsLoading } =
    useNeighborhoodsAddresses({
      cityId: city,
      districtID: district,
    });
  const { data: fullAddressData, isLoading: isFullAddressLoading } =
    useFullAddresses({
      cityId: city,
      districtID: district,
      neighbourhood: neighborhood,
    });
  const { data: ompData, isLoading: isOmpDataLoading } = useOmpAddresses({
    cityId: city,
    districtID: district,
    neighbourhood: neighborhood,
    stationId: chosenStationId,
  });

  const cbsIds = selectedRows?.map((selectedRow: any) => {
    const notifItem = data?.find((item: any) => {
      return selectedRow == item?.notificationID;
    });
    return notifItem?.componentGisId;
  });
  const getAddressFromIds = useStationIdFromCbsId({ cbsIds });
  const autoFilledData = useDetailLocation({
    stationId: getAddressFromIds?.data,
  });
  const { showToast } = useToast();
  useEffect(() => {
    if (cbsIds?.length == selectedRows?.length) {
      if (getAddressFromIds?.data && autoFilledData?.data) {
        const data = autoFilledData?.data?.responseList?.[0];
        setValue("city", data?.cityCode);
        setValue("district", data?.districtCode);
        setValue("neighborhood", data?.neighbourhoodCode);
        setAutoFill(true);
      }
    }
  }, [cbsIds]);
  const tabs = [
    { id: 0, title: "Adres", active: true, value: "Address" },
    { id: 1, title: "CBS ID", active: false, value: "OMP" },
  ];

  const createPlannedOutage = useCreatePlannedOutage();
  const queryClient = useQueryClient();

  useEffect(() => {
    const emptyForm = {
      city: "",
      district: "",
      neighborhood: "",
      complaint: "",
      importance: "",
      description: "",
      cbsId: "",
      stationId: "",
    };
    reset(emptyForm);
  }, [activeTab]);
  useEffect(() => {
    const emptyForm = {
      district: "",
      neighborhood: "",
      complaint: "",
      importance: "",
      description: "",
      cbsId: "",
      stationId: "",
    };
    reset((prev) => ({ ...prev, ...emptyForm }));
  }, [city]);

  const keysToInvalidate = [
    ["awaitingPlannedoutages"],
    ["GetPlannedStatusCountOne"],
    ["GetPlannedStatusCountTwo"],
    ["GetPlannedStatusCountThree"],
  ];
  const onSubmit = (values: DrawerFormValues) => {
    const dataParams = {
      cbsId: values.cbsId,
      reasonType: values.reason,
      description: values.description,
      startDateTime: values?.startDateTime,
      endDateTime: values?.endDateTime,
    };
    createPlannedOutage.mutate(
      { dataParams },
      {
        onSuccess: (response) => {
          const { responseStatusCode, responseMessage } = response || {};

          // DURUM 1
          if (responseStatusCode === 600) {
            showToast(
              responseMessage ||
                `Seçtiğiniz şebeke unsurunda  numaralı kesinti devam etmektedir. Aynı şebeke unsuruna birden fazla plansız kesinti oluşturulamaz!`,
              "error"
            );
            return;
          }

          // DURUM 2
          if (responseStatusCode === 601) {
            showToast(
              responseMessage ||
                `Seçtiğiniz şebeke unsurunun üst hiyerarşisinde  numaralı kesinti devam etmektedir. Mevcutta kesinti bulunan bir şebeke unsurunda tekrar plansız bir kesinti oluşturulamaz!`,
              "error"
            );
            return;
          }

          // DURUM 3
          if (responseStatusCode === 602) {
            showToast(
              responseMessage ||
                `Seçtiğiniz şebeke unsurunun alt hiyerarşisinde  numaralı kesinti devam etmektedir. Devam edilmesi durumunda belirtilen kesintiler yeni oluşturulacak kesinti ile birleştirilecektir!`,
              "error" // or "error", depending on your UI style
            );
            return;
          }

          // Default success
          showToast("İşleminiz başarıyla gerçekleştirilmiştir.", "success");

          keysToInvalidate.forEach((key) =>
            queryClient.invalidateQueries({ queryKey: key })
          );
        },
        onError: () => {
          showToast("İşlem Başarısız", "error");
        },
      }
    );

    reset({
      city: "",
      district: "",
      neighborhood: "",
      stationId: "",
      reason: "",
      cbsId: "",
      startDateTime: "",
      endDateTime: "",
      description: "",
    });
    onClose();
  };
  const { t } = useTranslation();

  return (
    <Drawer
      isOpen={isOpen}
      onClose={onClose}
      onSubmit={handleSubmit(onSubmit)}
      title={drawerValues?.title}
    >
      <div className="outage-drawer-forms-cotainer">
        <Tabs tabs={tabs} activeTab={activeTab} onTabClick={setActiveTab} />
        <div className="outage-drawer-forms-cotainer__content">
          <div className="stage-box">
            <div className="stage-box__header">
              <span className="">
                {stages?.length > 1 ? "Planlı Kademeli Kesinti Oluştur" : null}
              </span>
              <Button
                variant="secondary"
                leftIcon={<AddPlusSvg stroke="#344054" />}
                onClick={stageHandler}
              >
                Kademe Ekle
              </Button>
            </div>
            {stages?.length > 1 ? (
              <div className="stage-box__body">
                {stages?.map((item) => (
                  <Button
                    key={item?.id}
                    onClick={() => setActiveStage(item.id)}
                    variant={item.id === activeStage ? "primary" : "secondary"}
                  >
                    {item?.title}
                  </Button>
                ))}
              </div>
            ) : null}
          </div>
          <div className="warning-box">
            <div className="warning-box__icon">
              <CircledWarningSvg />
            </div>
            <p className="warning-box__text">
              Planlı Kesinti planlanan başlangıç zamanından en az 48 saat önce
              oluşturulmalıdır.
            </p>
          </div>

          {activeTab == "Address" ? (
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
          ) : (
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
                    error={errors.cbsId?.message}
                  />
                )}
              />
              {cbsId ? (
                <>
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
                </>
              ) : null}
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
              />{" "}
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
          )}
        </div>
      </div>
    </Drawer>
  );
};
