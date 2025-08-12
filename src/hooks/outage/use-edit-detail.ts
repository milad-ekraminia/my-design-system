// hooks/useDrawerFormLogic.ts
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useAddressData } from "../notifications/use-address-data";
import { editDetailOutageSchema } from "@/validations/outage/edit-detail-validation-modal";

export const useEditDetailFormLogic = ({
  addressData,
  data,
  onClose,
}: {
  data?: any;
  addressData?: any;
  onClose: () => void;
}) => {
  const [activeTab, setActiveTab] = useState("address");
  const [autoFill, setAutoFill] = useState(true);
  type DrawerFormValues = {
    city: string;
    district: string;
    neighborhood: string;
    stationId: string | number;
    cbsId: string;
  };
  const defaultValues: DrawerFormValues = {
    city: addressData?.responseList?.[0]?.cityCode || "",
    district: addressData?.responseList?.[0]?.districtCode || "",
    neighborhood: addressData?.responseList?.[0]?.neighbourhoodCode || "",
    stationId: data?.stationId || "",
    cbsId: data?.cbsId || "",
  };
  console.log("🚀 ~ useEditDetailFormLogic ~ defaultValues:", defaultValues);

  const {
    control,
    handleSubmit,
    watch,
    reset,

    formState: { errors },
  } = useForm({
    resolver: yupResolver(editDetailOutageSchema),
    defaultValues,
  });

  const city = watch("city");
  const district = watch("district");
  const neighborhood = watch("neighborhood");
  const chosenStationId = watch("stationId");

  const {
    cities,
    districts,
    neighbourhoods,
    fullAddressData,
    ompData,
    loadingStates,
  } = useAddressData({
    city,
    district,
    neighborhood,
    stationId: chosenStationId,
  });

  useEffect(() => {
    reset(defaultValues);
  }, [activeTab]);

  useEffect(() => {
    if (autoFill) {
      setAutoFill(false);
      return;
    }
    const clearForm = {
      district: "",
      neighborhood: "",
      cbsId: "",
      stationId: "",
    };
    reset((prev) => ({ ...prev, ...clearForm }));
  }, [city]);

  const onSubmit = (values: any) => {
    const dataParams: any = {
      cbsId: values.cbsId,
    };
    if (dataParams == "") {
      onClose();
    }
    console.log("🚀 ~ onSubmit ~ dataParams:", dataParams);
  };

  return {
    control,
    handleSubmit,
    onSubmit,
    errors,
    activeTab,
    setActiveTab,
    city,
    district,
    neighborhood,
    chosenStationId,
    cities,
    districts,
    neighbourhoods,
    fullAddressData,
    ompData,
    loadingStates,
  };
};
