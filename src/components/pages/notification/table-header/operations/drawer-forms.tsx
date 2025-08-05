import Drawer from "@/components/ui/drawer/drawer";
import Tabs from "@/components/ui/tabs/tabs";
import { drawerFormsSelectOptions } from "@/helpers/data/notification";

import { DrawerFormsOmp } from "./drawer-forms-omp";
import { DrawerFormsAddress } from "./drawer-forms-address";
import { useDrawerFormLogic } from "@/hooks/notifications/use-drawer-form-logic";
interface DrawerProps {
  isOpen: boolean;
  onClose: () => void;
  drawerValues: {
    title: string;
    type: string;
  };
  data?: any;
  selectedRows?: any;
}
// type DrawerFormValues = {
//   city: string;
//   district: string;
//   neighborhood: string;
//   stationId: string | number;
//   cbsId: string;
//   complaint: string;
//   importance: string;
//   description: string;
// };
export const DrawerForms = ({
  isOpen,
  onClose,
  drawerValues,
  data,
  selectedRows,
}: DrawerProps) => {
  // const [activeTab, setActiveTab] = useState("Address");
  // const [autoFill, setAutoFill] = useState(false);
  // const [hasAutoFilled, setHasAutoFilled] = useState(false);
  // const defaultValues: DrawerFormValues = {
  //   city: "",
  //   district: "",
  //   neighborhood: "",
  //   stationId: "",
  //   cbsId: "",
  //   complaint: "",
  //   importance: "",
  //   description: "",
  // };
  // const {
  //   control,
  //   handleSubmit,
  //   watch,
  //   reset,
  //   setValue,
  //   formState: { errors },
  // } = useForm<DrawerFormValues>({
  //   resolver: yupResolver(unplannedOutageSchema),
  //   defaultValues,
  // });
  // const city = watch("city");
  // const district = watch("district");
  // const neighborhood = watch("neighborhood");
  // const chosenStationId = watch("stationId");

  // const { data: cities, isLoading: isCitiesLoading } = useCityAddressData();
  // const { data: districts, isLoading: isDistrictsLoading } =
  //   useDistrictsAddressData({ cityId: city });
  // const { data: neighbourhoods, isLoading: isneighbourhoodsLoading } =
  //   useNeighborhoodsAddresses({
  //     cityId: city,
  //     districtID: district,
  //   });
  // const { data: fullAddressData, isLoading: isFullAddressLoading } =
  //   useFullAddresses({
  //     cityId: city,
  //     districtID: district,
  //     neighbourhood: neighborhood,
  //   });
  // const { data: ompData, isLoading: isOmpDataLoading } = useOmpAddresses({
  //   cityId: city,
  //   districtID: district,
  //   neighbourhood: neighborhood,
  //   stationId: chosenStationId,
  // });

  // const cbsIds = selectedRows?.map((selectedRow: any) => {
  //   const notifItem = data?.find((item: any) => {
  //     return selectedRow == item?.notificationId;
  //   });
  //   return notifItem?.componentGisId;
  // });
  // const getAddressFromIds = useStationIdFromCbsId({ cbsIds });
  // const autoFilledData = useDetailLocation({
  //   stationId: getAddressFromIds?.data,
  // });
  // const { showToast } = useToast();
  // const tabs = [
  //   { id: 0, title: "Adres", active: true, value: "Address" },
  //   { id: 1, title: "CBS ID", active: false, value: "OMP" },
  // ];

  // const createUnplannedOutageFromExistingNotifications =
  //   useUnplannedOutageFromExistingNotifications();
  // const createUnplannedOutage = useCreateUnplannedOutage();
  // const queryClient = useQueryClient();

  // const addressSelectOptions = drawerFormsSelectOptions[0];
  // const ompSelectOptions = drawerFormsSelectOptions[1];
  // // STEP 1 - Set CITY
  // useEffect(() => {
  //   const shouldAutofill =
  //     cbsIds?.length === selectedRows?.length &&
  //     getAddressFromIds?.data &&
  //     autoFilledData?.data?.responseList?.length > 0;

  //   if (shouldAutofill && !hasAutoFilled) {
  //     const data = autoFilledData?.data?.responseList?.[0];
  //     if (data) {
  //       setValue("city", data.cityCode);
  //       setAutoFill(true); // let others know autofill is in progress
  //       setHasAutoFilled(true); // so we don't autofill again
  //     }
  //   }
  // }, [
  //   cbsIds?.length,
  //   selectedRows?.length,
  //   getAddressFromIds?.data,
  //   autoFilledData?.data,
  //   hasAutoFilled,
  //   setValue,
  // ]);

  // // STEP 2 - Set DISTRICT after city and districts loaded
  // useEffect(() => {
  //   const data = autoFilledData?.data?.responseList?.[0];
  //   if (!data || !districts?.length) return;

  //   const exists = districts.some(
  //     (d: any) => d.districtCode === data.districtCode
  //   );
  //   if (exists) {
  //     setValue("district", data.districtCode);
  //   }
  // }, [districts, autoFilledData?.data, setValue]);

  // // STEP 3 - Set NEIGHBORHOOD after district and neighborhoods loaded
  // useEffect(() => {
  //   const data = autoFilledData?.data?.responseList?.[0];
  //   if (!data || !neighbourhoods?.length) return;

  //   const exists = neighbourhoods.some(
  //     (n: any) => n.neighbourhoodCode === data.neighbourhoodCode
  //   );
  //   if (exists) {
  //     setValue("neighborhood", data.neighbourhoodCode); // FIXED: this should be "neighborhood", not "neighbourhoodCode"
  //   }
  // }, [neighbourhoods, autoFilledData?.data, setValue]);

  // useEffect(() => {
  //   const emptyForm = {
  //     city: "",
  //     district: "",
  //     neighborhood: "",
  //     complaint: "",
  //     importance: "",
  //     description: "",
  //     cbsId: "",
  //     stationId: "",
  //   };
  //   reset(emptyForm);
  // }, [activeTab]);
  // useEffect(() => {
  //   if (autoFill) {
  //     // Skip reset on first autofill
  //     setAutoFill(false);
  //     return;
  //   }

  //   const emptyForm = {
  //     district: "",
  //     neighborhood: "",
  //     complaint: "",
  //     importance: "",
  //     description: "",
  //     cbsId: "",
  //     stationId: "",
  //   };
  //   reset((prev) => ({ ...prev, ...emptyForm }));
  // }, [city]);

  // const keysToInvalidate = [
  //   ["NotificationGrid"],
  //   ["ActiveNotificationCount"],
  //   ["CancelNotificationCount"],
  //   ["OutagesAssignedNotificationCount"],
  // ];
  // const onSubmit = (values: DrawerFormValues) => {
  //   const dataParams: any = {
  //     cbsId: values.cbsId,
  //     subjectType: values.complaint,
  //     priorityType: values.importance,
  //     description: values.description,
  //   };
  //   // !TODO This condition was added because the same drawer is triggered on both the unplanned outages and the notifications page. Please make sure to review and refactor this part as well.
  //   if (!selectedRows?.length) {
  //     createUnplannedOutage.mutate(
  //       { dataParams },
  //       {
  //         onSuccess: (response) => {
  //           const { responseStatusCode, responseMessage } = response || {};

  //           // DURUM 1
  //           if (responseStatusCode === 600) {
  //             showToast(
  //               responseMessage ||
  //                 `Seçtiğiniz şebeke unsurunda  numaralı kesinti devam etmektedir. Aynı şebeke unsuruna birden fazla plansız kesinti oluşturulamaz!`,
  //               "error"
  //             );
  //             return;
  //           }

  //           // DURUM 2
  //           if (responseStatusCode === 601) {
  //             showToast(
  //               responseMessage ||
  //                 `Seçtiğiniz şebeke unsurunun üst hiyerarşisinde  numaralı kesinti devam etmektedir. Mevcutta kesinti bulunan bir şebeke unsurunda tekrar plansız bir kesinti oluşturulamaz!`,
  //               "error"
  //             );
  //             return;
  //           }

  //           // DURUM 3
  //           if (responseStatusCode === 602) {
  //             showToast(
  //               responseMessage ||
  //                 `Seçtiğiniz şebeke unsurunun alt hiyerarşisinde  numaralı kesinti devam etmektedir. Devam edilmesi durumunda belirtilen kesintiler yeni oluşturulacak kesinti ile birleştirilecektir!`,
  //               "error" // or "error", depending on your UI style
  //             );
  //             return;
  //           }

  //           // Default success
  //           showToast("İşleminiz başarıyla gerçekleştirilmiştir.", "success");

  //           keysToInvalidate.forEach((key) =>
  //             queryClient.invalidateQueries({ queryKey: key })
  //           );
  //         },
  //         onError: () => {
  //           showToast("İşlem Başarısız", "error");
  //         },
  //       }
  //     );
  //   } else {
  //     // For the notification page, connects the selected notification to an new outage
  //     dataParams.notificationIds = selectedRows;
  //     createUnplannedOutageFromExistingNotifications.mutate(
  //       { dataParams },
  //       {
  //         onSuccess: (response) => {
  //           const { responseStatusCode, responseMessage } = response || {};

  //           // DURUM 1
  //           if (responseStatusCode === 600) {
  //             showToast(
  //               responseMessage ||
  //                 `Seçtiğiniz şebeke unsurunda  numaralı kesinti devam etmektedir. Aynı şebeke unsuruna birden fazla plansız kesinti oluşturulamaz!`,
  //               "error"
  //             );
  //             return;
  //           }

  //           // DURUM 2
  //           if (responseStatusCode === 601) {
  //             showToast(
  //               responseMessage ||
  //                 `Seçtiğiniz şebeke unsurunun üst hiyerarşisinde  numaralı kesinti devam etmektedir. Mevcutta kesinti bulunan bir şebeke unsurunda tekrar plansız bir kesinti oluşturulamaz!`,
  //               "error"
  //             );
  //             return;
  //           }

  //           // DURUM 3
  //           if (responseStatusCode === 602) {
  //             showToast(
  //               responseMessage ||
  //                 `Seçtiğiniz şebeke unsurunun alt hiyerarşisinde  numaralı kesinti devam etmektedir. Devam edilmesi durumunda belirtilen kesintiler yeni oluşturulacak kesinti ile birleştirilecektir!`,
  //               "error" // or "error", depending on your UI style
  //             );
  //             return;
  //           }

  //           // Default success
  //           showToast("İşleminiz başarıyla gerçekleştirilmiştir.", "success");

  //           keysToInvalidate.forEach((key) =>
  //             queryClient.invalidateQueries({ queryKey: key })
  //           );
  //         },
  //         onError: () => {
  //           showToast("İşlem Başarısız", "error");
  //         },
  //       }
  //     );
  //   }
  //   reset({
  //     city: "",
  //     district: "",
  //     neighborhood: "",
  //     complaint: "",
  //     importance: "",
  //     description: "",
  //     cbsId: "",
  //     stationId: "",
  //   });
  //   setAutoFill(false);
  //   onClose();
  // };
  const {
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
  } = useDrawerFormLogic({ selectedRows, data, onClose });
  const addressSelectOptions = drawerFormsSelectOptions[0];
  const ompSelectOptions = drawerFormsSelectOptions[1];
  const tabs = [
    { id: 0, title: "Adres", active: true, value: "Address" },
    { id: 1, title: "CBS ID", active: false, value: "OMP" },
  ];

      console.log("🚀 ~ DrawerForms ~ isOpen:", isOpen)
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
            <DrawerFormsAddress
              errors={errors}
              control={control}
              cities={cities}
              districts={districts}
              neighbourhoods={neighbourhoods}
              fullAddressData={fullAddressData}
              ompData={ompData}
              addressSelectOptions={addressSelectOptions}
              city={city}
              district={district}
              neighborhood={neighborhood}
              chosenStationId={chosenStationId}
              {...loadingStates}
            />
          ) : (
            <DrawerFormsOmp
              errors={errors}
              control={control}
              ompSelectOptions={ompSelectOptions}
            />
          )}
          <button type="submit" style={{ display: "none" }} />
        </div>
      </div>
    </Drawer>
  );
};
