import Drawer from "@/components/ui/drawer/drawer";
import { NotificationModal } from "@/components/ui/notification/notification-modal/notification-modal";
import Table from "@/components/ui/Table/table";
import { openDrawer } from "@/store/app/drawer-slice";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import InteruptionsNotification from "./interuptions-notification";
import {
  useAssignToInterruption,
  useAssignToInterruptionPost,
} from "@/hooks/notifications";
import { Loader } from "@/components/ui/loader/loader";
import { useToast } from "@/providers/toast-provider";
interface DrawerProps {
  isOpen: boolean;
  onClose: () => void;
  data: any;
  columns: any;
  selectedRows: any;
  drawerValues?: {
    title: string;
    type: string;
  };
  isLoading?: boolean;
  hasPagination?: boolean;
  pageChangeHanlder?: (page: number) => void;
  currentPage?: number;
  totalPagesProp?: number;
  pageSize?: number;
  setPageSize?: (pageSize: number) => void;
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
  isLoading,
  hasPagination,
  pageChangeHanlder,
  currentPage,
  totalPagesProp,
  pageSize,
  setPageSize,
  selectedRows,
}: DrawerProps) => {
  const { showToast } = useToast();
  const [chosenValue, setChosenValue] = useState<number>();
  const [showNotificationModal, setShowNotificationModal] = useState(false);
  console.log("ayirsecs", drawerValues?.type, drawerValues?.type == "ayir");
  useEffect(() => {
    if (drawerValues?.type == "ayir") {
      console.log('adawdawd');
      setShowNotificationModal(true);
    }
  }, []);
  const submitHandler = () => {
    setShowNotificationModal(true);
  };
  const handleCancel = () => {
    setShowNotificationModal(false);
  };

  const handleCloseModal = () => {
    setShowNotificationModal(false);
  };
  const assignToInterruptionMutation = useAssignToInterruptionPost();

  const handleConfirm = () => {
    if (drawerValues?.type == "ata") {
      assignToInterruptionMutation?.mutate(
        {
          outageId: chosenValue as number,
          notificationIds: selectedRows,
        },
        {
          onSuccess: () => {
            showToast("İşleminiz başarıyla gerçekleştirilmiştir.", "success");
            setShowNotificationModal(false);
            onClose();
          },
        }
      );
    }
    setShowNotificationModal(false);
    onClose();
  };

  const dispatch = useDispatch();
  const idClickHandler = (type: string) => {
    handleCloseModal();
    dispatch(openDrawer({ title: "TBC524", type }));
  };
  const {
    data: assignModalData,
    isLoading: assignModalLoading,
    isPending: assignModalPending,
  } = useAssignToInterruption({
    notificationIds: selectedRows,
    outageId: chosenValue,
  });
  const notifText =
    drawerValues?.type == "ata" ? (
      <span className="interuptions-notification__title">
        <span>Seçtiğiniz</span>
        {selectedRows?.length > 0
          ? selectedRows?.map((item: number, index: number) => (
              <span
                key={item}
                className="interuptions-notification__title-items"
              >
                <button
                  className="item-id"
                  onClick={() => {
                    idClickHandler("notification");
                  }}
                >
                  {item}
                </button>
                {index < selectedRows.length - 1 && <span>, </span>}
              </span>
            ))
          : null}
        <span>numaralı bildirim</span>
        <button
          className="item-id"
          onClick={() => {
            idClickHandler("outage");
          }}
        >
          {chosenValue}
        </button>{" "}
        <span>numaralı kesintiye </span>
        <span>bağlanacaktır.</span>
        <span> Onaylıyor musunuz?</span>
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

  const ataNoDataText = (
    <span className="interuptions-notification__title">
      <span>Seçtiğiniz</span>
      {selectedRows?.length > 0
        ? selectedRows?.map((item: number, index: number) => (
            <span key={item} className="interuptions-notification__title-items">
              <button
                className="item-id"
                onClick={() => {
                  idClickHandler("notification");
                }}
              >
                {item}
              </button>
              {index < selectedRows.length - 1 && <span>, </span>}
            </span>
          ))
        : null}
      <span>numaralı bildirim</span>
      <button
        className="item-id"
        onClick={() => {
          idClickHandler("outage");
        }}
      >
        {chosenValue}
      </button>{" "}
      <span>numaralı kesinti</span>
      <span>uyuşmamaktadır</span>
    </span>
  );
  return (
    <>
      {drawerValues?.type == "ata" ? (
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
              isLoading={isLoading}
              renderLoading={() => <Loader />}
              maxHeight="600px"
              hasRadio
              selectedItem={chosenValue}
              setRadioSelect={setChosenValue}
              hasPagination={hasPagination}
              pageChangeHanlder={pageChangeHanlder}
              currentPage={currentPage}
              totalPagesProp={totalPagesProp}
              pageSize={pageSize}
              setPageSize={setPageSize}
              idKey={drawerValues?.type == "ata" ? "outageID" : undefined}
            />
          </div>
        </Drawer>
      ) : null}
      <NotificationModal
        isOpen={showNotificationModal}
        onClose={handleCloseModal}
        title={drawerValues?.title}
        onConfirm={handleConfirm}
        onCancel={handleCancel}
        submitButtonText="Onayla"
        cancelButtonText="Vazgeç"
        footerType="confirmationNotif"
        disabled={!assignModalData || assignModalLoading || assignModalPending}
      >
        <InteruptionsNotification
          text={assignModalData ? notifText : ataNoDataText}
          data={assignModalData}
          isLoading={assignModalLoading || assignModalPending}
        />
      </NotificationModal>
    </>
  );
};
