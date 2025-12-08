import Drawer from "@/components/ui/drawer/drawer";
import SelectInput from "@/components/ui/input/select-input/select-input";
import { useFetchForwardNotificationOptions } from "@/hooks/notifications/use-forward-notification";
import { openDrawer } from "@/store/app/drawer-slice";
import { useDispatch } from "react-redux";
interface ForwardNotificationProps {
  isOpen: boolean;
  onClose: () => void;
  drawerValues?: {
    title: string;
    type: string;
  };
  notificationId: number;
}
const ForwardNotification = ({
  isOpen,
  onClose,
  drawerValues,
  notificationId,
}: ForwardNotificationProps) => {
  const submitHandler = () => {
    onClose();
  };
  const dispatch = useDispatch();
  const { data, isLoading } = useFetchForwardNotificationOptions({
    enabledFetching: isOpen,
  });
  console.log("🚀 ~ ForwardNotification ~ data:", data)
  const idClickHandler = (value: any) => {
    dispatch(
      openDrawer({
        title: "TBC524",
        type: "notification",
        id: value,
        rowData: value,
      })
    );
  };
  return (
    <Drawer
      isOpen={isOpen}
      onClose={onClose}
      onSubmit={submitHandler}
      title={drawerValues?.title}
      closeBtnText="Vazgeç"
    >
      <div className="forward-notification">
        <div className="forward-notification__content">
          <span className="forward-notification__content-id-title">
            Kayıtlı Operasyon Birimi:{" "}
          </span>
          <span className="forward-notification__content-id-value">
            Diyarbakır Genel Merkezi{" "}
          </span>
        </div>
        <div className="forward-notification__forwarding">
          <div className="forward-notification__forwarding-header">
            <span className="title">Yönlendirilecek Birim</span>
            <p className="description">
              <button className="item-id" onClick={() => idClickHandler(84832)}>
                {notificationId}
              </button>{" "}
              nolu bildirim seçtiğiniz operasyon birimine yönlendirilecektir.
            </p>
          </div>
          <div className="forward-notification__forwarding-body">
            <SelectInput
              placeholder="Operasyon Merkezi seçiniz."
              label="Operasyon Merkezi"
              setValue={() => {}}
              isLoading={isLoading}
              options={
                data?.data?.items?.map((item: any) => ({
                  displayName: item?.operationCenterName,
                  value: item?.id,
                  id: item?.id,
                })) ?? []
              }
            />
          </div>
        </div>
      </div>
    </Drawer>
  );
};

export default ForwardNotification;
