import { TableAlertSvg } from "@/assets/icons/table-alert-svg";
import Drawer from "@/components/ui/drawer/drawer";
import { Input } from "@/components/ui/input/Input";
import SelectInput from "@/components/ui/input/select-input/select-input";
import { TextArea } from "@/components/ui/input/textarea/textarea";
import Tabs from "@/components/ui/tabs/tabs";
import { drawerFormsSelectOptions } from "@/helpers/data/notification";
import {
  useCreateUnplannedOutage,
  useStationIdFromCbsId,
  useUnplannedOutageFromExistingNotifications,
} from "@/hooks/notifications";
import { useToast } from "@/providers/toast-provider";
import { useEffect, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { unplannedOutageSchema } from "@/validations/notifications/drawer-forms";
import { yupResolver } from "@hookform/resolvers/yup";
import { Controller, useForm } from "react-hook-form";
import {
  useCityAddressData,
  useDistrictsAddressData,
  useFullAddresses,
  useNeighborhoodsAddresses,
  useOmpAddresses,
} from "@/hooks/notifications/use-get-address";
import { useDetailLocation } from "@/hooks/outage/use-detail-location";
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
  complaint: string;
  importance: string;
  description: string;
};
export const DrawerForms = ({
  isOpen,
  onClose,
  drawerValues,
  data,
  selectedRows,
}: DrawerProps) => {
  const [activeTab, setActiveTab] = useState("Address");
  const [autoFill, setAutoFill] = useState(false);
  const [hasAutoFilled, setHasAutoFilled] = useState(false);
  const defaultValues: DrawerFormValues = {
    city: "",
    district: "",
    neighborhood: "",
    stationId: "",
    cbsId: "",
    complaint: "",
    importance: "",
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
    resolver: yupResolver(unplannedOutageSchema),
    defaultValues,
  });
  const city = watch("city");
  const district = watch("district");
  const neighborhood = watch("neighborhood");
  const chosenStationId = watch("stationId");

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
      return selectedRow == item?.notificationId;
    });
    return notifItem?.componentGisId;
  });
  const getAddressFromIds = useStationIdFromCbsId({ cbsIds });
  const autoFilledData = useDetailLocation({
    stationId: getAddressFromIds?.data,
  });
  const { showToast } = useToast();
  const tabs = [
    { id: 0, title: "Adres", active: true, value: "Address" },
    { id: 1, title: "CBS ID", active: false, value: "OMP" },
  ];

  const createUnplannedOutageFromExistingNotifications =
    useUnplannedOutageFromExistingNotifications();
  const createUnplannedOutage = useCreateUnplannedOutage();
  const queryClient = useQueryClient();

  const addressSelectOptions = drawerFormsSelectOptions[0];
  const ompSelectOptions = drawerFormsSelectOptions[1];
  // STEP 1 - Set CITY
  useEffect(() => {
    const shouldAutofill =
      cbsIds?.length === selectedRows?.length &&
      getAddressFromIds?.data &&
      autoFilledData?.data?.responseList?.length > 0;

    if (shouldAutofill && !hasAutoFilled) {
      const data = autoFilledData?.data?.responseList?.[0];
      if (data) {
        setValue("city", data.cityCode);
        setAutoFill(true); // let others know autofill is in progress
        setHasAutoFilled(true); // so we don't autofill again
      }
    }
  }, [
    cbsIds?.length,
    selectedRows?.length,
    getAddressFromIds?.data,
    autoFilledData?.data,
    hasAutoFilled,
    setValue,
  ]);

  // STEP 2 - Set DISTRICT after city and districts loaded
  useEffect(() => {
    const data = autoFilledData?.data?.responseList?.[0];
    if (!data || !districts?.length) return;

    const exists = districts.some((d) => d.districtCode === data.districtCode);
    if (exists) {
      setValue("district", data.districtCode);
    }
  }, [districts, autoFilledData?.data, setValue]);

  // STEP 3 - Set NEIGHBORHOOD after district and neighborhoods loaded
  useEffect(() => {
    const data = autoFilledData?.data?.responseList?.[0];
    if (!data || !neighbourhoods?.length) return;

    const exists = neighbourhoods.some(
      (n) => n.neighbourhoodCode === data.neighbourhoodCode
    );
    if (exists) {
      setValue("neighborhood", data.neighbourhoodCode); // FIXED: this should be "neighborhood", not "neighbourhoodCode"
    }
  }, [neighbourhoods, autoFilledData?.data, setValue]);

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
    if (autoFill) {
      // Skip reset on first autofill
      setAutoFill(false);
      return;
    }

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
    ["NotificationGrid"],
    ["ActiveNotificationCount"],
    ["CancelNotificationCount"],
    ["OutagesAssignedNotificationCount"],
  ];
  const onSubmit = (values: DrawerFormValues) => {
    const dataParams: any = {
      cbsId: values.cbsId,
      subjectType: values.complaint,
      priorityType: values.importance,
      description: values.description,
    };
    console.log("🚀 ~ onSubmit ~ dataParams:", dataParams)
    // !TODO This condition was added because the same drawer is triggered on both the unplanned outages and the notifications page. Please make sure to review and refactor this part as well.
    if (!selectedRows?.length) {
      createUnplannedOutage.mutate(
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
    } else {
      // For the notification page, connects the selected notification to an new outage
      dataParams.notificationIds = selectedRows;
      createUnplannedOutageFromExistingNotifications.mutate(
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
    }

    reset({
      city: "",
      district: "",
      neighborhood: "",
      complaint: "",
      importance: "",
      description: "",
      cbsId: "",
      stationId: "",
    });
    setAutoFill(false);
    onClose();
  };
  console.log("🚀 ~ onSubmit ~ onClose:", city, district, neighborhood);
  return (
    <Drawer
      isOpen={isOpen}
      onClose={onClose}
      onSubmit={handleSubmit(onSubmit)}
      title={drawerValues?.title}
    >
      <div className="notification-drawer-forms-cotainer">
        <Tabs tabs={tabs} activeTab={activeTab} onTabClick={setActiveTab} />
        <div
          className="notification-drawer-forms-cotainer__content"
          // onSubmit={onSubmit}
        >
          {activeTab === "Address" ? (
            <div className="notification-drawer-forms-cotainer__content-adress">
              {/* City */}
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
                    disabled={!city}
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
                    disabled={!city || !district}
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
              <Controller
                name="complaint"
                control={control}
                render={({ field }) => (
                  <SelectInput
                    {...field}
                    placeholder="Şikayet türü seçiniz"
                    label="Şikayet Türü"
                    options={addressSelectOptions.sikayat ?? []}
                    selected={field.value}
                    setValue={(val: any) => field.onChange(val)}
                    error={errors.complaint?.message}
                  />
                )}
              />
              <Controller
                name="importance"
                control={control}
                render={({ field }) => (
                  <SelectInput
                    {...field}
                    placeholder="Önem derecesi seçiniz"
                    label="Önem Derecesi"
                    options={addressSelectOptions.onem ?? []}
                    selected={field.value}
                    setValue={(val: any) => field.onChange(val)}
                    error={errors.importance?.message}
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
                  <span>Şebekenin Son Versiyonuna Göre; </span>
                  <span>-‍Etkilenen Abone Sayısı: 490</span>
                  <span>-Etkilenen Kofre Sayısı:120</span>
                </div>
              </div>
            </div>
          ) : (
            <div className="notification-drawer-forms-cotainer__content-omp">
              <Controller
                name="cbsId"
                control={control}
                render={({ field }) => (
                  <Input
                    {...field}
                    label="CBS ID"
                    placeholder="CBS ID giriniz"
                    value={field.value}
                    onChange={(e: any) => field.onChange(e.target.value)}
                    error={errors.cbsId?.message}
                  />
                )}
              />

              <Controller
                name="complaint"
                control={control}
                render={({ field }) => (
                  <SelectInput
                    {...field}
                    placeholder="Şikayet türü seçiniz"
                    label="Şikayet Türü"
                    options={ompSelectOptions?.sikayat ?? []}
                    selected={field.value}
                    setValue={(val: any) => field.onChange(val)}
                    error={errors.complaint?.message}
                  />
                )}
              />
              <Controller
                name="importance"
                control={control}
                render={({ field }) => (
                  <SelectInput
                    {...field}
                    placeholder="Önem derecesi seçiniz"
                    label="Önem Derecesi"
                    options={ompSelectOptions?.onem ?? []}
                    selected={field.value}
                    setValue={(val: any) => field.onChange(val)}
                    error={errors.importance?.message}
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
                  <span>Şebekenin Son Versiyonuna Göre; </span>
                  <span>-‍Etkilenen Abone Sayısı: 490</span>
                  <span>-Etkilenen Kofre Sayısı:120</span>
                </div>
              </div>
            </div>
          )}
          <button type="submit" style={{ display: "none" }} />
        </div>
      </div>
    </Drawer>
  );
};
