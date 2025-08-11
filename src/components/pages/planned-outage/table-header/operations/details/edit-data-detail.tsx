import Modal from "@/components/ui/modal-wrapper/modal-wrapper";
import Tabs from "@/components/ui/tabs/tabs";
import { useState } from "react";
import { EditDataDetailAdress } from "./edit-data-detail-address";
import { EditDataDetailCbs } from "./edit-data-detail-cbs";
import { Button } from "@/components/ui/button/button";

const tabs = [
  { id: 0, title: "Adres", active: true, value: "address" },
  { id: 1, title: "CBS ID", active: false, value: "omp" },
];
export const EditDataDetail = ({
  setShowEdit,
  showEdit,
}: {
  setShowEdit: any;
  showEdit: boolean;
}) => {
  const [activeTab, setActiveTab] = useState("address");

  return (
    <Modal onClose={() => setShowEdit(false)} isOpen={showEdit}>
      <div className="edit-data-detail-modal">
        <div className="edit-header">
          <span>Düzenle</span>
        </div>
        <div className="edit-body">
          <Tabs tabs={tabs} activeTab={activeTab} onTabClick={setActiveTab} />
          {activeTab == "address" ? (
            <EditDataDetailAdress />
          ) : (
            <EditDataDetailCbs />
          )}
        </div>
        <div className="edit-footer">
          <Button variant="secondary">İptal Et</Button>
          <Button variant="primary">Kaydet</Button>
        </div>
      </div>
    </Modal>
  );
};
