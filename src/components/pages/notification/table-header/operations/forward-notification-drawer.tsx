import { AlertSvg } from "@/assets/icons/alert-svg";
import Drawer from "@/components/ui/drawer/drawer";
import SelectInput from "@/components/ui/input/select-input/select-input";
import {
  createUnplannedOutageSelectOptions,
  notificationForward,
} from "@/helpers/data/notification";
import { openDrawer } from "@/store/app/drawer-slice";
import { useDispatch } from "react-redux";
interface ForwardNotificationProps {
  isOpen: boolean;
  onClose: () => void;
  drawerValues?: {
    title: string;
    type: string;
  };
}
const ForwardNotification = ({
  isOpen,
  onClose,
  drawerValues,
}: ForwardNotificationProps) => {
  const submitHandler = () => {
    onClose();
  };
  const dispatch = useDispatch();
  
  // TODO add rowdata after api setting
  const idClickHandler = (value: any) => {
    dispatch(openDrawer({ title: "TBC524", type: "notification", id: value ,rowData:value}));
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
        <div className="forward-notification__unit">
          <div className="forward-notification__unit-header">
            <div className="icon">
              <AlertSvg stroke="#1570EF" />
            </div>
            <span className="title">Detay bilgisi</span>
          </div>
          <div className="forward-notification__unit-body">
            {notificationForward?.map((item) => (
              <div className="item" key={item?.title}>
                <span className="title">{item?.title}</span>
                <span className="value">{item?.value}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="forward-notification__forwarding">
          <div className="forward-notification__forwarding-header">
            <span className="title">Yönlendirilecek Birim</span>
            <p className="description">
              <button className="item-id" onClick={() => idClickHandler(84832)}>
                84832
              </button>{" "}
              nolu bildirim seçtiğiniz operasyon birimine yönlendirilecektir.
            </p>
          </div>
          <div className="forward-notification__forwarding-body">
            <SelectInput
              placeholder="İl seçiniz."
              label="İl"
              setValue={() => {}}
              options={createUnplannedOutageSelectOptions[0]?.il ?? []}
            />
            <SelectInput
              placeholder="İlçe seçiniz."
              label="İlçe"
              setValue={() => {}}
              options={createUnplannedOutageSelectOptions[0]?.ilce ?? []}
            />
          </div>
        </div>
      </div>
    </Drawer>
  );
};

export default ForwardNotification;
