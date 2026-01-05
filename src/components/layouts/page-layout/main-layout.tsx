import PagesHeader from "@/components/layouts/page-layout/pages-header/pages-header";
import Footer from "@/components/layouts/footer/footer";
import Sidebar from "@/components/layouts/sidebar/sidebar";
import "./main-layout.scss";
import Drawer from "@/components/ui/drawer/drawer";
import { useDispatch, useSelector } from "react-redux";
import { closeDrawer } from "@/store/app/drawer-slice";
import {
  setAddressData,
  setAddressLoading,
  setAddressError,
  type Province,
  type District,
} from "@/store/app/address-slice";
import {
  setForwardNotificationOptions,
  setForwardNotificationLoading,
  setForwardNotificationError,
} from "@/store/app/forward-notification-slice";
import Details from "@/components/pages/notification/table-header/operations/details/details";
import { ToastProvider } from "@/providers/toast-provider";
import { DetailDrawerWrapper } from "@/components/pages/outages/unplanned/table-header/operations/details/details-drawer-wrapper";
import { DetailDrawerWrapper as PlannedDetailDrawer } from "@/components/pages/outages/planned/shared/operations/details-drawer-wrapper";
import { getClassNames } from "@/helpers/get-class-names";
import { useGetAllAddress } from "@/hooks/use-get-all-address";
import { useEffect } from "react";
import { useFetchForwardNotificationOptions } from "@/hooks/notifications/use-forward-notification";

interface MainLayoutProps {
  children: React.ReactNode;
  title: string;
  hasNotification?: boolean;
  hasRefresh?: boolean;
  className?: string;
  pageKey?: string;
}

const MainLayout = ({
  children,
  title,
  hasNotification,
  hasRefresh = false,
  className,
  pageKey = "",
}: MainLayoutProps) => {
  const dispatch = useDispatch();
  const {
    isOpen,
    title: drawerTitle,
    type,
    id,
  } = useSelector((state: any) => state?.drawer);
  const fullscreen = useSelector((state: any) => state?.ogssLayout?.fullscreen);

  // Fetch and save address data to Redux
  const {
    data: addressData,
    isLoading: isAddressLoading,
    error: addressError,
  } = useGetAllAddress();
  const { data, isLoading, error } = useFetchForwardNotificationOptions({
    enabledFetching: true,
  });
  useEffect(() => {
    if (isAddressLoading) {
      dispatch(setAddressLoading(true));
    } else if (addressError) {
      dispatch(
        setAddressError(
          addressError instanceof Error
            ? addressError.message
            : "Failed to fetch address data"
        )
      );
    } else if (addressData) {
      const addressArray = addressData?.data?.items || [];

      // Transform data into separate province and district lists
      const provinceList: Province[] = addressArray.map((item: any) => ({
        ilAdi: item.ilAdi,
        ilKodu: item.ilKodu,
      }));

      // Flatten all districts from all items into one list
      const districtList: District[] = addressArray.flatMap((item: any) =>
        (item.ilceler || []).map((ilce: any) => ({
          ilceAdi: ilce.ilceAdi,
          ilceKodu: ilce.ilceKodu,
          ilKodu: item.ilKodu, // Optionally track which province this district belongs to
        }))
      );

      dispatch(setAddressData({ provinceList, districtList }));
    }
  }, [addressData, isAddressLoading, addressError, dispatch]);

  // Fetch and save forward notification options data to Redux
  useEffect(() => {
    if (isLoading) {
      dispatch(setForwardNotificationLoading(true));
    } else if (error) {
      dispatch(
        setForwardNotificationError(
          error instanceof Error
            ? error.message
            : "Failed to fetch forward notification options"
        )
      );
    } else if (data) {
      const options =
        data?.data?.items?.map((item: any) => ({
          id: item.id,
          operationCenterName: item.operationCenterName,
        })) || [];
      dispatch(setForwardNotificationOptions(options));
    }
  }, [data, isLoading, error, dispatch]);
  return (
    <ToastProvider>
      <div className="layout">
        {!fullscreen ? <Sidebar /> : null}
        <div
          className={getClassNames("layout__content", [
            [fullscreen, "expanded"],
          ])}
        >
          <main className={`layout__main ${className}`}>
            {!fullscreen ? (
              <PagesHeader
                title={title}
                hasNotification={hasNotification}
                hasRefresh={hasRefresh}
                pageKey={pageKey}
              />
            ) : (
              <div></div>
            )}
            {children}
          </main>
          {!fullscreen ? <Footer /> : null}
        </div>
      </div>
      <Drawer
        isOpen={type == "notification" && !!isOpen}
        onClose={() => dispatch(closeDrawer())}
        title={drawerTitle}
        size={"lg"}
        hasFooter={false}
      >
        <div className="outage-details-drawer">
          <Details notificationId={id} />
        </div>
      </Drawer>
      <DetailDrawerWrapper
        selectedRows={[id as number]}
        isDrawerOpen={type == "outage" && !!isOpen}
        closeDrawer={() => {
          dispatch(closeDrawer());
        }}
      />
      <PlannedDetailDrawer
        selectedRows={[id as number]}
        isDrawerOpen={type == "plannedOutage" && isOpen}
        closeDrawer={() => {
          dispatch(closeDrawer());
        }}
      />
    </ToastProvider>
  );
};

export default MainLayout;
