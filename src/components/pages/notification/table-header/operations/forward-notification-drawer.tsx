import { AlertSvg } from "@/assets/icons/alert-svg";
import Drawer from "@/components/ui/drawer/drawer";
import SelectInput from "@/components/ui/input/select-input/select-input";
import { notificationForward } from "@/helpers/data/notification";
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
              84832 nolu bildirim seçtiğiniz operasyon birimine
              yönlendirilecektir.
            </p>
          </div>
          <div className="forward-notification__forwarding-body">
            <SelectInput
              placeholder="Seçiniziz"
              label="İl"
              setValue={() => {}}
              options={[]}
            />
            <SelectInput
              placeholder="Seçiniziz"
              label="İlçe"
              setValue={() => {}}
              options={[]}
            />
          </div>
        </div>
      </div>
    </Drawer>
  );
};

export default ForwardNotification;
