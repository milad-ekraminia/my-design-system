import { useState } from "react";
import { EarthLocationSvg } from "@/assets/icons/earth-location-svg";
import { DocumentSvg } from "@/assets/icons/document-svg";
import { FolderCloseSvg } from "@/assets/icons/folder-close-svg";
import { ListSvg } from "@/assets/icons/list-svg";
import { Button } from "@/components/ui/button/button";
import { DropdownWrapper } from "@/components/ui/dropdown/dropdown-wrapper/drop-down-wrapper";
import { NotificationModal } from "@/components/ui/notification-modal/notification-modal";
import { getClassNames } from "@/helpers/get-class-names";
import AssignToInterruption from "./operations/assign-to-interruption";
import OutageTree from "./operations/outage-tree";
import CreateLevel from "./operations/create-level";
import { DrawerTable } from "./drawer-table";
import {
  outageOperationColumns,
  outageOperationData,
} from "@/helpers/data/outage";
import { DrawerForms } from "./drawer-forms";
interface OperationsProps {
  selectedRows?: number[];
}
export const OutageOperations = ({ selectedRows = [] }: OperationsProps) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [tableDrawer, setTableDrawer] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const [drawerValues, setDrawerValues] = useState({
    title: "",
    type: "",
  });
  const [modalValues, setModalValues] = useState({
    title: "",
    description: "",
  });

  const IsMultiple = selectedRows.length > 1;
  const handleCancel = () => {
    setIsModalOpen(false);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setModalValues({ title: "", description: "" });
  };

  const handleConfirm = () => {
    setIsModalOpen(false);
  };

  const optionsHandler = (option: string) => {
    switch (option) {
      case "notif":
        setIsModalOpen(!isModalOpen);
        setModalValues({
          title: "modal title",
          description: "modal desc",
        });
        break;
      // case "table":
      //   setTableDrawer(!tableDrawer);
      //   setModalValues({
      //     title: "modal title",
      //     description: "modal desc",
      //   });
      //   break;
    }
  };
  const content = (
    <div className="menu-container">
      <AssignToInterruption
        setDrawerValues={setDrawerValues}
        setIsDrawerOpen={setIsDrawerOpen}
        isDrawerOpen={isDrawerOpen}
      />
      <OutageTree selectedRows={selectedRows} />
      <CreateLevel
        selectedRows={selectedRows}
        setTableDrawer={setTableDrawer}
        tableDrawer={tableDrawer}
      />
      <button
        className={getClassNames("menu-item", [[IsMultiple, "disabled"]])}
        disabled={IsMultiple}
        onClick={() => {
          optionsHandler("tree");
        }}
      >
        <div className="menu-item-text">
          <div className="menu-item-text-title">
            <DocumentSvg />

            <span>Kesintinin Detayına Git</span>
          </div>
        </div>
      </button>
      <button className="menu-item">
        <div className="menu-item-text">
          <div className="menu-item-text-title">
            <EarthLocationSvg />
            <span>Kesintiyi Haritada Göster</span>
          </div>
        </div>
      </button>
      <button
        className="menu-item"
        onClick={() => {
          optionsHandler("notif");
        }}
      >
        <div className="menu-item-text">
          {" "}
          <div className="menu-item-text-title">
            <FolderCloseSvg />
            <span> Kesintiyi İptal Et</span>
          </div>
        </div>
      </button>
      <button
        className="menu-item"
        onClick={() => {
          optionsHandler("notif");
        }}
      >
        <div className="menu-item-text">
          {" "}
          <div className="menu-item-text-title">
            <FolderCloseSvg />
            <span> Kesintiyi Arşivle</span>
          </div>
        </div>
      </button>
    </div>
  );
  return (
    <>
      <DropdownWrapper
        title={
          <div className="operation-title">
            <span className="">Operasyonlar</span>
            <div className="operation-title-amount">
              {selectedRows.length} Kesinti
            </div>
          </div>
        }
        toggleBtn={
          <Button onClick={() => {}} variant="secondary" leftIcon={<ListSvg />}>
            <span className="">Operasyonlar</span>
          </Button>
        }
        closeButton={true}
        leftOffset="-100px"
      >
        {content}
      </DropdownWrapper>
      <NotificationModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        title={modalValues.title}
        description={modalValues.description}
        onConfirm={handleConfirm}
        onCancel={handleCancel}
        submitButtonText="Devam Et"
        cancelButtonText="Vazgeç"
        footerType="confirmationNotif"
      >
        <p className="operation-notif-body">
          Seçtiğiniz 1234 numaralı bildirim 3456 numaralı kesinti ile
          eşleştirilecektir. Onaylıyor musunuz?
        </p>
      </NotificationModal>

      <DrawerTable
        title="Kesintiye Ata"
        onClose={() => {
          setTableDrawer(false);
        }}
        isOpen={tableDrawer}
        data={outageOperationData}
        columns={outageOperationColumns}
      />
      <DrawerForms
        drawerValues={drawerValues}
        onClose={() => {
          setIsDrawerOpen(false);
        }}
        isOpen={isDrawerOpen}
      />
    </>
  );
};
