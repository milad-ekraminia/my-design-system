import { AlertSvg } from "@/assets/icons/alert-svg";
import { EditPenSvg } from "@/assets/icons/edit-pen-svg";
import { PinSvg } from "@/assets/icons/pin-svg";
import { NotificationModal } from "@/components/ui/notification/notification-modal/notification-modal";
import {
  detailsCompletionData,
  detailsLocationData,
  detailsOutageData,
} from "@/helpers/data/outage";
import { useState } from "react";
import UpdateDataModal from "./update-data-modal";

const DataDetails = () => {
  const [showModal, setShowModal] = useState(false);
  const handleCloseModal = () => {
    setShowModal(false);
  };

  const handleConfirm = () => {
    setShowModal(false);
  };
  const handleCancel = () => {
    setShowModal(false);
  };
  return (
    <>
      <div className="data-details">
        <div className="data-details__item">
          <div className="data-details__item-header">
            <div className="icon">
              <AlertSvg stroke="#1570EF" />
            </div>
            <span className="title">Kesinti Detayları</span>
          </div>
          <div className="data-details__item-body">
            {detailsOutageData?.map((item) => (
              <div className="item" key={item?.id}>
                <span className="title">{item?.title}</span>
                <span className="value">{item?.value}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="data-details__item">
          <div className="data-details__item-header">
            <div className="icon">
              <PinSvg stroke="#1570EF" />
            </div>
            <span className="title">Lokasyon Detayları</span>
          </div>
          <div className="data-details__item-body">
            {detailsLocationData?.map((item) => (
              <div className="item" key={item?.id}>
                <span className="title">{item?.title}</span>
                <span className="value">{item?.value}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="data-details__item">
          <div className="data-details__item-header data-details__item-header-with-action">
            <div className="header-title">
              <div className="icon">
                <AlertSvg stroke="#1570EF" />
              </div>
              <span className="title">Kesinti Tamamlama Bilgileri</span>
            </div>
            <button
              className="header-action"
              onClick={() => {
                setShowModal(true);
              }}
            >
              <EditPenSvg stroke="#175CD3" />
              <span className="">Güncelle</span>
            </button>
          </div>
          <div className="data-details__item-body">
            {detailsCompletionData?.map((item) => (
              <div className="item" key={item?.id}>
                <span className="title">{item?.title}</span>
                <span className="value">{item?.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <NotificationModal
        isOpen={showModal}
        onClose={handleCloseModal}
        title={"Kesinti Tamamlama Bilgileri"}
        onConfirm={handleConfirm}
        onCancel={handleCancel}
        submitButtonText="Kaydet"
        cancelButtonText="Vazgeç"
        footerType="addNotif"
        icon={<EditPenSvg />}
        modalSize="md"
      >
        <UpdateDataModal />
      </NotificationModal>
    </>
  );
};

export default DataDetails;
