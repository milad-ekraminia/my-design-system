import { AddPlusSvg } from "@/assets/icons/add-plus-svg";
import { CircledWarningSvg } from "@/assets/icons/circled-warning-svg";
import { Button } from "@/components/ui/button/button";
import Drawer from "@/components/ui/drawer/drawer";
import Tabs from "@/components/ui/tabs/tabs";
import {
  useCreatePlannedOutage,
  useStationIdFromCbsId,
} from "@/hooks/notifications";
import { useCityAddressData } from "@/hooks/notifications/use-get-address";
import { useDetailLocation } from "@/hooks/outage/use-detail-location";
import { useToast } from "@/providers/toast-provider";
import {
  ompSchema,
  stageSchema,
} from "@/validations/notifications/drawer-forms";
import { yupResolver } from "@hookform/resolvers/yup";
import { useQueryClient } from "@tanstack/react-query";
import { useEffect, useMemo, useState } from "react";
import { useFieldArray, useForm } from "react-hook-form";
import { PlannedOutageOmp } from "./planned-outage-omp";
import { PlannedOutageAddress } from "./planned-outage-address";
import { PlannedOutageFormTableModal } from "./planned-outage-table-modal";
import * as yup from "yup";
import { CloseSvg } from "@/assets/icons/close-svg";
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
export const CreatePlannedOutageForm = ({
  isOpen,
  onClose,
  drawerValues,
  data,
  selectedRows,
}: DrawerProps) => {
  const [activeTab, setActiveTab] = useState("Address");
  const [autoFill, setAutoFill] = useState(false);
  const [activeStageIndex, setActiveStageIndex] = useState(0);
  const [showTableModal, setShowTableModal] = useState(false);
  const stageHandler = () => {
    append({
      city: "",
      district: "",
      neighborhood: "",
      stationId: "",
      cbsId: "",
      startDateTime: "",
      endDateTime: "",
      reason: "",
      description: "",
    });
  };

  type AddressStage = {
    city?: string;
    district?: string;
    neighborhood?: string;
    stationId?: string | number;
    cbsId: string;
    reason: string;
    description: string;
    startDateTime: string;
    endDateTime: string;
    cityName?: string;
    districtName?: string;
    neighborhoodName?: string;
  };

  type OmpFields = {
    cbsId: string;
    reason: string;
    description: string;
    startDateTime: string;
    endDateTime: string;
  };

  type DrawerFormValues = { stages: AddressStage[] } | OmpFields;
  const schema = useMemo(() => {
    if (activeTab === "OMP") {
      return ompSchema as yup.AnyObjectSchema;
    } else {
      return yup.object({
        stages: yup
          .array()
          .of(stageSchema)
          .min(1, "En az bir aşama eklenmelidir")
          .required("Aşamalar zorunludur"),
      }) as yup.AnyObjectSchema;
    }
  }, [activeTab]);
  const {
    control,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors },
  } = useForm<DrawerFormValues>({
    resolver: yupResolver(schema),
    defaultValues: {
      stages: [
        {
          city: "",
          district: "",
          neighborhood: "",
          stationId: "",
          cbsId: "",
          reason: "",
          description: "",
          startDateTime: "",
          endDateTime: "",
        },
      ],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "stages",
  });

  const { data: cities, isLoading: isCitiesLoading } = useCityAddressData({
    enabled: isOpen,
  });

  const cbsIds = selectedRows?.map((selectedRow: any) => {
    const notifItem = data?.find((item: any) => {
      return selectedRow == item?.outageId;
    });
    return notifItem?.componentGisId;
  });
  const getAddressFromIds = useStationIdFromCbsId({ cbsIds, enabled: isOpen });
  const autoFilledData = useDetailLocation({
    stationId: getAddressFromIds?.data,
    enabled: isOpen,
  });
  const { showToast } = useToast();
  useEffect(() => {
    if (cbsIds?.length == selectedRows?.length) {
      if (getAddressFromIds?.data && autoFilledData?.data) {
        const data = autoFilledData?.data?.responseList?.[0];
        setValue("stages.0.city", data?.cityCode);
        setValue("stages.0.district", data?.districtCode);
        setValue("stages.0.neighborhood", data?.neighbourhoodCode);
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

  const keysToInvalidate = [
    ["awaitingPlannedoutages"],
    ["GetPlannedStatusCountOne"],
    ["GetPlannedStatusCountTwo"],
    ["GetPlannedStatusCountThree"],
  ];
  const onSubmit = (values: any) => {
    if (fields?.length == 1 || activeTab == "OMP") {
      const dataParams: any = {
        cbsId: values?.stages[0].cbsId,
        reasonType: values?.stages[0].reason,
        description: values?.stages[0].description,
        startDateTime: values?.stages[0]?.startDateTime,
        endDateTime: values?.stages[0]?.endDateTime,
      };
      if (activeTab == "OMP") {
        dataParams.cbsId = values?.cbsId;
        dataParams.reasonType = values?.reason;
        dataParams.description = values?.description;
        dataParams.startDateTime = values?.startDateTime;
        dataParams.endDateTime = values?.endDateTime;
      }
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
            reset();
            setActiveStageIndex(0);
            onClose();
          },
          onError: () => {
            showToast("İşlem Başarısız", "error");
          },
        }
      );
    } else {
      setShowTableModal(true);
    }
  };

  const handleRemoveStage = (index: number) => {
    remove(index);

    setTimeout(() => {
      setActiveStageIndex(() => {
        const newLength = fields.length - 1; // because fields is not updated immediately
        if (newLength <= 0) return 0;
        if (index >= newLength) return newLength - 1; // if last removed, go to previous
        return index;
      });
    });
  };
  const stageHasError = (index: number) => {
    if (!("stages" in errors)) return false;
    return Boolean(errors.stages?.[index]);
  };
  useEffect(() => {
    if ("stages" in errors) {
      const stagesErrors = errors.stages || [];

      // Make sure findIndex exists
      const firstErrorIndex =
        Array.isArray(stagesErrors) && stagesErrors.findIndex
          ? stagesErrors.findIndex((stage) => stage != null)
          : -1;

      if (firstErrorIndex !== -1) {
        setActiveStageIndex(firstErrorIndex);
      }
    }
  }, [errors]);
  const handleClose = () => {
    reset({
      stages: [
        {
          city: "",
          district: "",
          neighborhood: "",
          stationId: "",
          cbsId: "",
          reason: "",
          description: "",
          startDateTime: "",
          endDateTime: "",
        },
      ],
      // if using OMP tab, you can reset those fields too
      cbsId: "",
      reason: "",
      description: "",
      startDateTime: "",
      endDateTime: "",
    });
    setActiveStageIndex(0);
    setAutoFill(false);
    onClose(); // actually close the drawer
  };

  return (
    <>
      <Drawer
        isOpen={isOpen}
        onClose={handleClose}
        onSubmit={handleSubmit(onSubmit)}
        title={drawerValues?.title}
        submitBtnText={
          fields?.length > 1 && activeTab == "Address"
            ? "Tüm Kademeleri Görüntüle"
            : "Kaydet"
        }
      >
        <div className="outage-drawer-forms-cotainer">
          <Tabs tabs={tabs} activeTab={activeTab} onTabClick={setActiveTab} />
          <div className="outage-drawer-forms-cotainer__content">
            {activeTab === "Address" ? (
              <>
                <div className="stage-box">
                  <div className="stage-box__header">
                    <span className="">
                      {fields?.length > 1
                        ? "Planlı Kademeli Kesinti Oluştur"
                        : null}
                    </span>
                    <Button
                      variant="secondary"
                      leftIcon={<AddPlusSvg stroke="#344054" />}
                      onClick={stageHandler}
                    >
                      Kademe Ekle
                    </Button>
                  </div>
                  {fields?.length > 1 ? (
                    <div className="stage-box__body">
                      {fields?.map((item, index) => {
                        const hasError = stageHasError(index);

                        return (
                          <Button
                            key={item?.id}
                            onClick={() => setActiveStageIndex(index)}
                            variant={"secondary"}
                            className={`${
                              index === activeStageIndex ? "active" : ""
                            } ${hasError ? "error" : ""}`}
                            rightIcon={
                              <span
                                onClick={() => {
                                  handleRemoveStage(index);
                                }}
                                style={{
                                  display: "flex",
                                  justifyContent: "center",
                                  alignItems: "center",
                                }}
                              >
                                <CloseSvg
                                  width="16"
                                  height="16"
                                  stroke="currentColor"
                                />
                              </span>
                            }
                          >
                            {`${index + 1}. Kademe`}
                          </Button>
                        );
                      })}
                    </div>
                  ) : null}
                </div>
                <div className="warning-box">
                  <div className="warning-box__icon">
                    <CircledWarningSvg />
                  </div>
                  <p className="warning-box__text">
                    Planlı Kesinti planlanan başlangıç zamanından en az 48 saat
                    önce oluşturulmalıdır.
                  </p>
                </div>
                {fields[activeStageIndex] && (
                  <div key={fields[activeStageIndex].id}>
                    <PlannedOutageAddress
                      errors={
                        "stages" in errors
                          ? errors.stages?.[activeStageIndex]
                          : undefined
                      }
                      control={control}
                      cities={cities}
                      chosenStationId={watch(
                        `stages.${activeStageIndex}.stationId`
                      )}
                      autoFill={autoFill}
                      isCitiesLoading={isCitiesLoading}
                      index={activeStageIndex}
                      watch={watch}
                      setValue={setValue}
                    />
                  </div>
                )}
              </>
            ) : (
              <PlannedOutageOmp
                control={control}
                errors={errors}
                watch={watch}
              />
            )}
          </div>
        </div>
      </Drawer>

      <PlannedOutageFormTableModal
        show={showTableModal}
        setShow={() => {
          setShowTableModal(false);
        }}
        stages={watch("stages")}
        remove={handleRemoveStage}
      />
    </>
  );
};
