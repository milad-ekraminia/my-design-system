import { AddPlusSvg } from "@/assets/icons/add-plus-svg";
import { CircledWarningSvg } from "@/assets/icons/circled-warning-svg";
import { Button } from "@/components/ui/button/button";
import Drawer from "@/components/ui/drawer/drawer";
import Tabs from "@/components/ui/tabs/tabs";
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
import {  useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import * as yup from "yup";
import { PlannedOutageOmp } from "./planned-outage-omp";
import { PlannedOutageAddress } from "./planned-outage-address";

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
      return selectedRow == item?.outageId;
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
            <PlannedOutageAddress
              errors={errors}
              control={control}
              cities={cities}
              districts={districts}
              neighbourhoods={neighbourhoods}
              fullAddressData={fullAddressData}
              ompData={ompData}
              city={city}
              district={district}
              neighborhood={neighborhood}
              chosenStationId={chosenStationId}
              isCitiesLoading={isCitiesLoading}
              isDistrictsLoading={isDistrictsLoading}
              isneighbourhoodsLoading={isneighbourhoodsLoading}
              isFullAddressLoading={isFullAddressLoading}
              isOmpDataLoading={isOmpDataLoading}
              autoFill={autoFill}
            />
          ) : (
            <PlannedOutageOmp errors={errors} control={control} />
          )}
        </div>
      </div>
    </Drawer>
  );
};
