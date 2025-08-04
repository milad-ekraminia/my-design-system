import { AlertTriangle } from "@/assets/icons/alert-triangle";
import { Button } from "@/components/ui/button/button";
import Modal from "@/components/ui/modal-wrapper/modal-wrapper";
import { NotificationModal } from "@/components/ui/notification/notification-modal/notification-modal";
import Table from "@/components/ui/Table/table";
import { outageAssignModalTableColumn } from "@/helpers/data/outage-planned-assing-modal-table-columns";
import { useState } from "react";

export const PlannedOutageFormTableModal = ({
  setShow,
  show,
  stages,
  remove,
}: {
  setShow: () => void;
  show: boolean;
  remove: any;
  stages: {
    city?: string;
    district?: string;
    neighborhood?: string;
    stationId?: string | number;
    cbsId: string;
    reason: string;
    description: string;
    startDateTime: string;
    endDateTime: string;
  }[];
}) => {
  const [sureDelete, setSureDelete] = useState(false);
  console.log("🚀 ~ stages:", stages);
  const onDelte = (item: any) => {
    setSureDelete(item);
  };
  const sureSubmitHandler = () => {};
  const columns = outageAssignModalTableColumn(onDelte);
  return (
    <Modal
      modalSize="md"
      onClose={() => setShow()}
      isOpen={show}
      styles={{ zIndex: sureDelete ? 1001 : 1003 }}
    >
      <div className="stages-modal">
        <div className="stages-modal__header">
          <span>Tüm Kademeleri Gör</span>
        </div>
        <div className="stages-modal__body">
          <Table
            data={stages ?? []}
            columns={columns ?? []}
            isLoading={false}
            maxHeight="200px"
            hasPagination={false}
            headerChildren={<></>}
          />
        </div>
        {/* <table className="stages-table">
          <thead>
            <tr>
              <th>Kademe</th>
              <th>Şehir</th>
              <th>İlçe</th>
              <th>Mahalle</th>
              <th>İstasyon</th>
              <th>CBS ID</th>
              <th>Başlangıç</th>
              <th>Bitiş</th>
              <th>Açıklama</th>
              <th>Gerekçe</th>
            </tr>
          </thead>
          <tbody>
            {stages?.map((stage, index) => (
              <tr key={index}>
                <td>{index + 1}. Kademe</td>
                <td>{stage.city}</td>
                <td>{stage.district}</td>
                <td>{stage.neighborhood}</td>
                <td>{stage.stationId}</td>
                <td>{stage.cbsId}</td>
                <td>{stage?.startDateTime}</td>
                <td>{stage?.endDateTime}</td>
                <td>{stage.description}</td>
                <td>{stage.reason}</td>
              </tr>
            ))}
          </tbody>
        </table> */}
        <div className="stages-modal__footer">
          <Button variant="secondary">İptal Et</Button>
          <Button variant="primary">Kaydet</Button>
        </div>
      </div>
      <NotificationModal
        isOpen={sureDelete}
        onClose={() => {
          setSureDelete(false);
        }}
        title={"UYARI"}
        onConfirm={() => {
          sureSubmitHandler();
        }}
        onCancel={() => {
          setSureDelete(false);
        }}
        submitButtonText="Sil"
        cancelButtonText="Vazgeç"
        footerType="confirmationError"
        modalSize="md"
        styles={{ zIndex: sureDelete ? 1003 : 1002 }}
        icon={<AlertTriangle />}
      >
        <span className="sure-outage-assing-delete-modal">
          İptal ederseniz tüm kademeler silinecektir.
        </span>
      </NotificationModal>
    </Modal>
  );
};
