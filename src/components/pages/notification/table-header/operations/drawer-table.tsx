import Drawer from "@/components/ui/drawer/drawer";
import { NotificationModal } from "@/components/ui/notification/notification-modal/notification-modal";
import Table from "@/components/ui/Table/table";
import { useState } from "react";
import InteruptionsNotification from "./interuptions-notification";
import { useDispatch } from "react-redux";
import { openDrawer } from "@/store/app/drawer-slice";
interface DrawerProps {
  isOpen: boolean;
  onClose: () => void;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  data: any;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  columns: any;
  drawerValues?: {
    title: string;
    type: string;
  };
}

export const DrawerTable = ({
  data,
  columns,
  isOpen,
  onClose,
  drawerValues = {
    title: "",
    type: "",
  },
}: DrawerProps) => {
  const [chosenValue, setChosenValue] = useState<number>();
  const [showNotificationModal, setShowNotificationModal] = useState(false);
  const submitHandler = () => {
    setShowNotificationModal(true);
  };
  const handleCancel = () => {
    setShowNotificationModal(false);
  };

  const handleCloseModal = () => {
    setShowNotificationModal(false);
  };

  const handleConfirm = () => {
    setShowNotificationModal(false);
    onClose();
  };
  const dispatch = useDispatch();
  const idClickHandler = (type: string) => {
    handleCloseModal();
    dispatch(openDrawer({ title: "TBC524", type }));
  };
  const notifText =
    drawerValues?.type == "ata" ? (
      <span className="interuptions-notification__title">
        Seçtiğiniz{" "}
        <button
          className="item-id"
          onClick={() => {
            idClickHandler("notification");
          }}
        >
          1234
        </button>{" "}
        numaralı bildirim
        <button
          className="item-id"
          onClick={() => {
            idClickHandler("outage");
          }}
        >
          3456
        </button>{" "}
        numaralı kesintiye bağlanacaktır. Onaylıyor musunuz?
      </span>
    ) : (
      <span className="interuptions-notification__title">
        Seçtiğiniz{" "}
        <button
          className="item-id"
          onClick={() => {
            idClickHandler("notification");
          }}
        >
          1234
        </button>{" "}
        numaralı bildirim
        <button
          className="item-id"
          onClick={() => {
            idClickHandler("outage");
          }}
        >
          3456
        </button>{" "}
        numaralı kesintiden ayrılacaktır. Onaylıyor musunuz?
      </span>
    );
  return (
    <>
      <Drawer
        isOpen={isOpen}
        onClose={onClose}
        onSubmit={submitHandler}
        title={drawerValues?.title}
      >
        <div className="notification-interuptions-drawer-table">
          <span className="notification-interuptions-drawer-table__title">
            Aktif Kesintiler
          </span>
          <Table
            data={data}
            columns={columns}
            isLoading={false}
            renderLoading={() => <div>Loading...</div>}
            maxHeight="400px"
            hasRadio
            selectedItem={chosenValue}
            setRadioSelect={setChosenValue}
          />
        </div>
      </Drawer>
      <NotificationModal
        isOpen={showNotificationModal}
        onClose={handleCloseModal}
        title={drawerValues?.title}
        onConfirm={handleConfirm}
        onCancel={handleCancel}
        submitButtonText="Onayla"
        cancelButtonText="Vazgeç"
        footerType="confirmationNotif"
      >
        <InteruptionsNotification text={notifText} />
      </NotificationModal>
    </>
  );
};
