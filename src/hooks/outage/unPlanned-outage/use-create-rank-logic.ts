import { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useToast } from "@/providers/toast-provider";

import { useAddressData } from "@/hooks/notifications/use-address-data";
import {
  createRankAddressSchema,
  createRankCbsSchema,
  CreateRankDrawerFormValues,
} from "@/validations/outage/unplanned-outage/drawer-forms";
import { usePostCreateRank } from "./use-post-create-rank";
import { useGetAddressCbsId } from "@/hooks/outage/use-get-address-cbsId";
import { useDebounce } from "@/hooks/outage/use-debounce";
import { useStationIdFromCbsId } from "@/hooks/notifications";
import { useUnplannedOutageAutofill } from "@/hooks/notifications/use-unplanned-outage-autofill";

export const useCreateRankLogic = ({
  selectedRows,
  onClose,
  isOpen,
  outageData,
}: {
  selectedRows?: any;
  onClose: () => void;
  isOpen?: boolean;
  outageData?: any;
}) => {
  const [activeTab, setActiveTab] = useState<"Address" | "CBS">("Address");

  // Autofill state ONLY for Address tab
  const [hasAutoFilled, setHasAutoFilled] = useState(false);

  // ---------------------- FORM ---------------------- //
  const schema = useMemo(
    () =>
      activeTab === "Address" ? createRankAddressSchema : createRankCbsSchema,
    [activeTab]
  );

  const defaultValuesByTab: Record<
    "Address" | "CBS",
    CreateRankDrawerFormValues
  > = useMemo(
    () => ({
      Address: {
        city: "",
        district: "",
        neighborhood: "",
        stationId: "",
        cbsId: "",
      },
      CBS: {
        cbsId: "",
        city: "",
        district: "",
        neighborhood: "",
        stationId: "",
      },
    }),
    []
  );

  const {
    control,
    handleSubmit,
    watch,
    reset,
    setValue,
    formState: { errors },
  } = useForm<CreateRankDrawerFormValues>({
    resolver: yupResolver(schema) as any,
    defaultValues: defaultValuesByTab[activeTab],
  });

  const city = watch("city");
  const district = watch("district");
  const neighborhood = watch("neighborhood");
  const chosenStationId = watch("stationId");
  const cbsId = watch("cbsId");
  const debouncedCbsId = useDebounce(cbsId, 400);

  // ---------------------- Data Sources ---------------------- //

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

  const cbsIds = useMemo(() => {
    if (!selectedRows?.length || !outageData?.length) return [];
    return selectedRows
      .map(
        (row: any) => outageData?.find((o: any) => o.outageId === row)?.gisId
      )
      .filter(Boolean);
  }, [selectedRows, outageData]);

  const stationIds = useStationIdFromCbsId({ cbsIds, enabled: isOpen });

  const autoFilledData = useUnplannedOutageAutofill({
    stationId: stationIds?.data,
    enabled: isOpen,
  });

  const { data: cbsAddressData, isLoading: isCbsAddressLoading } = useGetAddressCbsId({
    cbsId: debouncedCbsId,
    activeTab,
    initialCbsId: "",
  });

  // ---------------------- Tab Switch Reset ---------------------- //
  useEffect(() => {
    if (!isOpen) return;
    reset(defaultValuesByTab[activeTab]);
    setHasAutoFilled(false);
  }, [activeTab, isOpen, reset, defaultValuesByTab]);

  // =============================================================
  //                🔥🔥🔥  ADDRESS TAB AUTOFILL  🔥🔥🔥
  // =============================================================

  // 1) When we know station address → seed first field
  useEffect(() => {
    if (!isOpen) return;
    if (activeTab !== "Address") return;

    const a = autoFilledData?.[0];
    if (!a) return;
    if (hasAutoFilled) return;

    // Don't set if already set to prevent unnecessary updates
    if (city === a.cityCode) return;

    setValue("city", a.cityCode);
    setHasAutoFilled(true);
  }, [activeTab, isOpen, autoFilledData, hasAutoFilled, setValue, city]);

  // 2) Next: fill district when districts loaded
  useEffect(() => {
    if (activeTab !== "Address") return;
    if (!hasAutoFilled) return;

    const a = autoFilledData?.[0];
    if (!a || !districts?.length) return;

    // Don't set if already set to prevent unnecessary updates
    if (district === a.districtCode) return;

    const ok = districts.some((d: any) => d.districtCode === a.districtCode);
    if (ok) setValue("district", a.districtCode);
  }, [districts, activeTab, hasAutoFilled, autoFilledData, district, setValue]);

  // 3) Next: neighborhood
  useEffect(() => {
    if (activeTab !== "Address") return;
    if (!hasAutoFilled) return;

    const a = autoFilledData?.[0];
    if (!a || !neighbourhoods?.length) return;

    // Don't set if already set to prevent unnecessary updates
    if (neighborhood === a.neighbourhoodCode) return;

    const ok = neighbourhoods.some(
      (n: any) => n.neighbourhoodCode === a.neighbourhoodCode
    );
    if (ok) setValue("neighborhood", a.neighbourhoodCode);
  }, [
    neighbourhoods,
    activeTab,
    hasAutoFilled,
    autoFilledData,
    neighborhood,
    setValue,
  ]);

  // 4) Finally: stationId
  useEffect(() => {
    if (activeTab !== "Address") return;
    if (!hasAutoFilled) return;

    const sid = stationIds?.data;
    if (!sid || !fullAddressData?.length) return;

    // Don't set if already set to prevent infinite loop
 
    if (chosenStationId === sid) return;

    const ok = fullAddressData.some((s: any) => s.stationId === sid);
    if (ok) setValue("stationId", sid);
  }, [fullAddressData, outageData, setValue, isOpen, selectedRows]);
   useEffect(() => {
     if (!isOpen || activeTab == "CBS") return;

     const data = stationIds?.data;
     if (!data || !ompData?.length) return;

     const ompItem = ompData.find((n: any) => n.stationId === data);
     if (ompItem){
       setValue("cbsId", ompItem.cbsid);
     }else{
      setValue("cbsId", "");
     }
   }, [chosenStationId, ompData, setValue, isOpen, selectedRows]);

  // =============================================================
  //                    💡 CBS TAB Autofill (Keep as-is)
  // =============================================================
  useEffect(() => {
    if (activeTab !== "CBS") return;

    const a = cbsAddressData?.responseList?.[0];
    if (!a) return;

    reset((prev) => ({
      ...prev,
      city: a.cityCode ?? prev.city,
      district: a.districtCode ?? prev.district,
      neighborhood: a.neighbourhoodCode ?? prev.neighborhood,
      stationId: a.stationId ?? prev.stationId,
    }));
  }, [cbsAddressData]);
  useEffect(() => {
    if (activeTab !== "CBS") return;
    reset(defaultValuesByTab[activeTab]);

  }, [activeTab]);

  // ---------------------- Submit ---------------------- //

  const createRank = usePostCreateRank();
  const { showToast } = useToast();

  const onSubmit = (values: CreateRankDrawerFormValues) => {
    const dataParams = {
      cbsId: values.cbsId,
      outageId: selectedRows?.[0],
    };

    createRank.mutate(
      { dataParams },
      {
        onSuccess: () => {
          showToast("İşlem başarıyla.", "success");
          reset(defaultValuesByTab[activeTab]);
          onClose();
        },
        onError: () => showToast("İşlem başarısız.", "error"),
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
    loadingStates: {
      ...loadingStates,
      isCbsAddressLoading,
    },
  };
};
