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
  useStationWithAddress,
} from "@/hooks/notifications";
import { useToast } from "@/providers/toast-provider";
import { useEffect, useState } from "react";
import locationData from "@/helpers/data/converted_output.json";
import { useQueryClient } from "@tanstack/react-query";
import { unplannedOutageSchema } from "@/validations/notifications/drawer-forms";
import { yupResolver } from "@hookform/resolvers/yup";
import { Controller, useForm } from "react-hook-form";
import {
  useCityAddressData,
  useDistrictsAddressData,
  useFullAddresses,
  useNeighborhoodsAddresses,
} from "@/hooks/notifications/use-get-address";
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

  const { data: cities, isLoading: loadingCities } = useCityAddressData();

  const { data: districts, isLoading: loadingDistricts } =
    useDistrictsAddressData({ cityId: city });
  console.log("🚀 ~ districts:", districts);

  // 3) when a district is picked → get its neighbourhoods
  const { data: neighbourhoods, isLoading: loadingNeighbourhoods } =
    useNeighborhoodsAddresses({ cityId: city, districtID: district });
  const { data: fullAddressData, isLoading: loadingFullAddressData } =
    useFullAddresses({
      cityId: city,
      districtID: district,
      neighbourhood:neighborhood,
    });
    console.log("🚀 ~ fullAddressData:", fullAddressData)

  const cbsIds = selectedRows?.map((selectedRow: any) => {
    const notifItem = data?.find((item: any) => {
      return selectedRow == item?.notificationID;
    });
    return notifItem;
  });
  const getStationId = useStationIdFromCbsId({ cbsIds });

  // const [cities, setCities] = useState<any[]>([]);
  // const [districts, setDistricts] = useState<any[]>([]);
  const [neighborhoods, setNeighborhoods] = useState<any[]>([]);

  const { showToast } = useToast();

  const stationId = watch("stationId");
  const { data: stationData } = useStationWithAddress({
    city,
    district,
    neighborhood,
    stationId: getStationId?.data,
  });
  useEffect(() => {
    if (getStationId?.data) {
      setValue("stationId", getStationId?.data);
    }
  }, [cbsIds]);
  const tabs = [
    { id: 0, title: "Adres", active: true, value: "Address" },
    { id: 1, title: "CBS ID", active: false, value: "OMP" },
  ];

  const createUnplannedOutage = useCreateUnplannedOutage();
  const queryClient = useQueryClient();

  const addressSelectOptions = drawerFormsSelectOptions[0];
  const ompSelectOptions = drawerFormsSelectOptions[1];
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
  // useEffect(() => {
  //   setCities([...locationData.il]);
  // }, []);

  // useEffect(() => {
  //   const chosenCity = cities?.find((item) => item?.id == city);
  //   const districts = locationData?.ilce.filter((item) => {
  //     return item?.parentId == chosenCity?.id;
  //   });
  //   setDistricts([...districts]);
  // }, [city]);

  useEffect(() => {
    const chosenDistrict = districts?.find((item:any) => item?.id == district);
    const neighborhoods = locationData?.mahalle.filter(
      (item) => item?.parentId == chosenDistrict?.id
    );
    setNeighborhoods([...neighborhoods]);
  }, [district]);

  const keysToInvalidate = [
    ["NotificationGrid"],
    ["ActiveNotificationCount"],
    ["CancelNotificationCount"],
    ["OutagesAssignedNotificationCount"],
  ];
  const onSubmit = (values: DrawerFormValues) => {
    const dataParams = {
      cbsId: values.cbsId,
      subjectType: values.complaint,
      priorityType: values.importance,
      description: values.description,
    };
    createUnplannedOutage.mutate(
      { dataParams },
      {
        onSuccess: (response) => {
          const { responseStatusCode, responseMessage } = response || {};

          // DURUM 1
          if (responseStatusCode === 600) {
            showToast(
              responseMessage ||
                `Seçtiğiniz şebeke unsurunda XX numaralı kesinti devam etmektedir. Aynı şebeke unsuruna birden fazla plansız kesinti oluşturulamaz!`,
              "error"
            );
            return;
          }

          // DURUM 2
          if (responseStatusCode === 601) {
            showToast(
              responseMessage ||
                `Seçtiğiniz şebeke unsurunun üst hiyerarşisinde XX numaralı kesinti devam etmektedir. Mevcutta kesinti bulunan bir şebeke unsurunda tekrar plansız bir kesinti oluşturulamaz!`,
              "error"
            );
            return;
          }

          // DURUM 3
          if (responseStatusCode === 602) {
            showToast(
              responseMessage ||
                `Seçtiğiniz şebeke unsurunun alt hiyerarşisinde XX numaralı kesinti devam etmektedir. Devam edilmesi durumunda belirtilen kesintiler yeni oluşturulacak kesinti ile birleştirilecektir!`,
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
      complaint: "",
      importance: "",
      description: "",
      cbsId: "",
      stationId: "",
    });
    onClose();
  };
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
                      })) as any
                    }
                    selected={field.value}
                    setValue={field.onChange}
                    error={errors.city?.message}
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
                      })) as any
                    }
                    selected={field.value}
                    setValue={field.onChange}
                    error={errors.district?.message}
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
                      })) as any
                    }
                    selected={field.value}
                    setValue={field.onChange}
                    error={errors.neighborhood?.message}
                  />
                )}
              />

              <Controller
                name="stationId"
                control={control}
                render={({ field }) => (
                  <Input
                    {...field}
                    readOnly
                    label="İstasyon"
                    placeholder="İstasyon giriniz"
                    value={field.value}
                    // onChange={(e: any) => field.onChange(e.target.value)}
                    error={errors.stationId?.message}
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
                      (stationData &&
                        stationData?.length > 0 &&
                        stationData?.map(
                          (item: { ompName: string; cbsid: number }) => ({
                            displayName: item?.ompName,
                            value: item?.cbsid,
                            id: item?.cbsid,
                          })
                        )) ??
                      []
                    }
                    selected={field.value}
                    setValue={(val: any) => field.onChange(val)}
                    disabled={!stationData}
                    error={errors.cbsId?.message}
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

                    // onChange={(e: any) => field.onChange(e.target.value)}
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
