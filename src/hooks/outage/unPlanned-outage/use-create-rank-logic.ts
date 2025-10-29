// hooks/useDrawerFormLogic.ts
import { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/providers/toast-provider";

import { useAddressData } from "@/hooks/notifications/use-address-data";
import {
  createRankAddressSchema,
  createRankCbsSchema,
  CreateRankDrawerFormValues,
} from "@/validations/outage/unplanned-outage/drawer-forms";
import { usePostCreateRank } from "./use-post-create-rank";

export const useCreateRankLogic = ({
  selectedRows,
  onClose,
  isOpen,
}: {
  selectedRows?: any;
  onClose: () => void;
  isOpen?: boolean;
}) => {
  const [activeTab, setActiveTab] = useState<"Address" | "CBS">("Address");

  const schema = useMemo(
    () =>
      activeTab === "Address" ? createRankAddressSchema : createRankCbsSchema,
    [activeTab]
  );

  const defaultValuesByTab: Record<
    "Address" | "CBS",
    CreateRankDrawerFormValues
  > = {
    Address: {
      city: "",
      district: "",
      neighborhood: "",
      stationId: "",
      cbsId: "",
    },
    CBS: {
      cbsId: "",
    },
  };
  const defaultValues = defaultValuesByTab[activeTab];

  const {
    control,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = useForm<CreateRankDrawerFormValues>({
    resolver: yupResolver(schema) as any,
    defaultValues: defaultValuesByTab[activeTab],
    mode: "onSubmit",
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
    selectedRows,
    enabled: isOpen,
  });

  useEffect(() => {
    if (!isOpen) return;

    const emptyForm = {
      city: "",
      district: "",
      neighborhood: "",
      cbsId: "",
      stationId: "",
    };
    reset(emptyForm);
  }, [activeTab, isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const clearForm = {
      district: "",
      neighborhood: "",
      complaint: "",
      importance: "",
      description: "",
      cbsId: "",
      stationId: "",
    };
    reset((prev) => ({ ...prev, ...clearForm }));
  }, [city, isOpen]);

  const createRank = usePostCreateRank();
  const queryClient = useQueryClient();
  const { showToast } = useToast();

  const keysToInvalidate = [
    ["activeUnplannedOutage"],
    ["energizedOutage"],
    ["archiveOutageCount"],
    ["outages"],
  ];
  

  const onSubmit = (values: typeof defaultValues) => {
    const dataParams: any = {
      cbsId: values.cbsId,
      outageId: selectedRows?.[0],
    };

    if (selectedRows?.length) {
      dataParams.notificationIds = selectedRows;
    }

    createRank.mutate(
      { dataParams },
      {
        onSuccess: (response) => {
          const { responseStatusCode, responseMessage } = response || {};
          const message = responseMessage || "Bilinmeyen hata";

          if ([600, 601, 602].includes(responseStatusCode)) {
            showToast(message, "error");
            return;
          }

          showToast("İşleminiz başarıyla gerçekleştirilmiştir.", "success");
          keysToInvalidate.forEach((key) =>
            queryClient.invalidateQueries({ queryKey: key })
          );
          reset(defaultValues);
          onClose();
        },
        onError: () => {
          showToast("İşlem Başarısız", "error");
        },
      }
    );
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
