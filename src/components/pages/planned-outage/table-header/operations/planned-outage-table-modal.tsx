import { AlertTriangle } from "@/assets/icons/alert-triangle";
import { Button } from "@/components/ui/button/button";
import Modal from "@/components/ui/modal-wrapper/modal-wrapper";
import { NotificationModal } from "@/components/ui/notification/notification-modal/notification-modal";
import Table from "@/components/ui/Table/table";
import { outageAssignModalTableColumn } from "@/helpers/data/outage-planned-assing-modal-table-columns";
import { useTableColumns } from "@/hooks/use-table-columns";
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
  const [sureDelete, setSureDelete] = useState(null);
  const onDelte = (index: any) => {
    setSureDelete(index);
  };
  const sureSubmitHandler = () => {
    if (sureDelete !== null) {
      remove(sureDelete); // ✅ this removes the stage from `useFieldArray`
      setSureDelete(null);
    }
  };
   const { columnOrder, setColumnOrder, effectiveColumns } = useTableColumns({
     tableName: "plannedOutageTableModal",
     allColumns: outageAssignModalTableColumn(onDelte),
   });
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
            columns={effectiveColumns ?? []}
            isLoading={false}
            maxHeight="200px"
            hasPagination={false}
            headerChildren={<></>}
            columnOrder={columnOrder}
            setColumnOrder={setColumnOrder}
          />
        </div>
        <div className="stages-modal__footer">
          <Button variant="secondary">İptal Et</Button>
          <Button variant="primary">Kaydet</Button>
        </div>
      </div>
      <NotificationModal
        isOpen={!!sureDelete}
        onClose={() => {
          setSureDelete(null);
        }}
        title={"UYARI"}
        onConfirm={() => {
          sureSubmitHandler();
        }}
        onCancel={() => {
          setSureDelete(null);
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
