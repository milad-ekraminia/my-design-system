import { useState } from "react";
import { EarthLocationSvg } from "@/assets/icons/earth-location-svg";
import { DocumentSvg } from "@/assets/icons/document-svg";
import { FolderCloseSvg } from "@/assets/icons/folder-close-svg";
import { ListSvg } from "@/assets/icons/list-svg";
import { Button } from "@/components/ui/button/button";
import { DropdownWrapper } from "@/components/ui/dropdown/dropdown-wrapper/drop-down-wrapper";
import { getClassNames } from "@/helpers/get-class-names";
import AssignToInterruption from "./assign-to-interruption";
import CreateLevel from "./create-level";
import { DrawerTable } from "./drawer-table";
import {
  outageOperationColumns,
  outageOperationData,
} from "@/helpers/data/outage";
import { DrawerForms } from "./drawer-forms";
import CancelNotification from "./cancel-notification";
import Drawer from "@/components/ui/drawer/drawer";
import DetailsDrawer from "./details-drawer";
import { NetworkSvg } from "@/assets/icons/network-svg";
import TreeChart from "@/components/ui/tree-chart/tree-chart";
import { NotificationModal } from "@/components/ui/notification/notification-modal/notification-modal";
import { FolderArchiveSvg } from "@/assets/icons/folder-archive-svg";
import { OutageEnergySvg } from "@/assets/icons/outage-energy-svg";
import { CheckIconSvg } from "@/assets/icons/check-svg";
import { EmailSvg } from "@/assets/icons/email-svg";
import { NavigationSvg } from "@/assets/icons/navigation-svg";
import EnergyDrawer from "./energy-drawer";
import RedirectOutage from "./redirect-outage";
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
    formType: "",
  });
  const [modalValues, setModalValues] = useState<{
    title: string;
    description: string;
    type: string;
    text: JSX.Element | null;
  }>({
    title: "",
    description: "",
    type: "",
    text: null,
  });

  const [treeChartModal, setTreeChartModal] = useState(false);
  const [modalSize, setModalSize] = useState<"lg" | "full">("lg");

  const closeDrawer = () => {
    setTreeChartModal(false);
  };
  const modalSizeHanlder = () => {
    setModalSize(modalSize == "lg" ? "full" : "lg");
  };

  const handleCancel = () => {
    setIsModalOpen(false);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setModalValues({ title: "", description: "", type: "", text: null });
  };

  const handleConfirm = () => {
    setIsModalOpen(false);
  };

  const optionsHandler = (option: string) => {
    switch (option) {
      case "cancel-notif":
        setIsModalOpen(!isModalOpen);
        setModalValues({
          title: "Kesinti İptali",
          description:
            selectedRows?.length > 1
              ? "Seçili kesinti veya kesintiler iptal edilecektir. Bu kesintilere bağlı bildirimler açığa çıkacaktır.Onaylıyor musunuz?"
              : "",
          type: "cancel-notif",
          // text: "84832 numaralı kesinti iptal edilecektir. Onaylıyor musunuz?",
          text: (
            <>
              <button className="operation-notif-body__item-id">84832</button>{" "}
              numaralı kesinti iptal edilecektir. Onaylıyor musunuz?
            </>
          ),
        });
        break;
      case "archive-notif":
        setIsModalOpen(!isModalOpen);
        setModalValues({
          title: "Kesintiyi Arşivle",
          description:
            selectedRows?.length > 1
              ? "Seçtiğiniz kesintiler arşivlenecektir. Onaylıyor musunuz?"
              : "",
          type: "archive-notif",
          text: (
            <>
              Seçtiğiniz
              <button className="operation-notif-body__item-id">12345</button>
              numaralı kesinti arşivlenecektir.Onaylıyor musunuz?
            </>
          ),
        });
        break;
      case "tree":
        setTreeChartModal(!treeChartModal);
        break;
      case "data":
        setIsDrawerOpen(!isDrawerOpen);
        setDrawerValues({
          title: "TBC524",
          type: "data",
          formType: "",
        });
        break;
      case "energy":
        setIsDrawerOpen(!isDrawerOpen);
        setDrawerValues({
          title: "Kesintiye Enerji Ver",
          type: "energy",
          formType: "",
        });
        break;
      case "redirect-outage":
        setIsDrawerOpen(!isDrawerOpen);
        setDrawerValues({
          title: "Kesintiyi Farklı Birime Yönlendir",
          type: "redirect-outage",
          formType: "",
        });
        break;
      case "planned-outage":
        setIsModalOpen(!isModalOpen);
        setModalValues({
          title: "Planlı Kesintiyi Onayla",
          description:
            selectedRows?.length > 1
              ? "Seçtiğiniz planlı kesintiler onaylanacaktır. Onaylıyor musunuz?"
              : "",
          type: "planned-outage",
          text: (
            <>
              Seçtiğiniz
              <button className="operation-notif-body__item-id">
                12345
              </button>{" "}
              numaralı planlı kesinti onaylanacaktır.Onaylıyor musunuz?
            </>
          ),
        });
        break;
      case "sms":
        setIsModalOpen(!isModalOpen);
        setModalValues({
          title: "Manuel SMS Gönder",
          description: "",
          type: "sms",
          text: (
            <>
              Seçtiğiniz
              <button className="operation-notif-body__item-id">
                12345
              </button>{" "}
              numaralı kesinti için manuel SMS gönderilecektir.Onaylıyor
              musunuz?
            </>
          ),
        });
        break;
    }
  };
  const content = (
    <div className="menu-container">
      <AssignToInterruption
        setDrawerValues={setDrawerValues}
        setIsDrawerOpen={setIsDrawerOpen}
        isDrawerOpen={isDrawerOpen}
        selectedRows={selectedRows}
      />
      <button
        className={getClassNames("menu-item", [
          [selectedRows?.length != 1, "disabled"],
        ])}
        disabled={selectedRows?.length != 1}
        onClick={() => {
          optionsHandler("tree");
        }}
      >
        <div className="menu-item__tooltip">
          <span>İlgili aksiyon sadece tek bir kesinti için yapılabilir. </span>
        </div>
        <div className="menu-item-text">
          <div className="menu-item-text-title">
            <NetworkSvg stroke="#475467" />
            <span>Kesintiyi Ağaçta Göster</span>
          </div>
        </div>
      </button>
      <CreateLevel
        selectedRows={selectedRows}
        setTableDrawer={setTableDrawer}
        tableDrawer={tableDrawer}
      />
      <button
        className={getClassNames("menu-item", [
          [selectedRows?.length != 1, "disabled"],
        ])}
        disabled={selectedRows?.length != 1}
        onClick={() => {
          optionsHandler("energy");
        }}
      >
        <div className="menu-item__tooltip">
          <span>İlgili aksiyon sadece tek bir kesinti için yapılabilir. </span>
        </div>
        <div className="menu-item-text">
          <div className="menu-item-text-title">
            <OutageEnergySvg />
            <span> Kesintiye Enerji Ver</span>
          </div>
        </div>
      </button>
      <button
        className={getClassNames("menu-item", [
          [selectedRows?.length != 1, "disabled"],
        ])}
        disabled={selectedRows?.length != 1}
        onClick={() => {
          optionsHandler("data");
        }}
      >
        <div className="menu-item__tooltip">
          <span>İlgili aksiyon sadece tek bir kesinti için yapılabilir. </span>
        </div>
        <div className="menu-item-text">
          <div className="menu-item-text-title">
            <DocumentSvg />
            <span>Kesintinin Detayına Git</span>
          </div>
        </div>
      </button>
      <button
        className={getClassNames("menu-item", [
          [selectedRows?.length ==0, "disabled"],
        ])}
        disabled={selectedRows?.length ==0}
      >
        <div className="menu-item__tooltip">
          <span>İlgili aksiyon sadece tek bir kesinti için yapılabilir. </span>
        </div>
        <div className="menu-item-text">
          <div className="menu-item-text-title">
            <EarthLocationSvg />
            <span>Kesintiyi Haritada Göster</span>
          </div>
        </div>
      </button>
      <button
        className={getClassNames("menu-item", [
          [selectedRows?.length < 1, "disabled"],
        ])}
        disabled={selectedRows.length < 1}
        onClick={() => {
          optionsHandler("cancel-notif");
        }}
      >
        <div className="menu-item__tooltip">
          <span>İlgili aksiyon sadece tek bir kesinti için yapılabilir. </span>
        </div>
        <div className="menu-item-text">
          <div className="menu-item-text-title">
            <FolderCloseSvg />
            <span> Kesintiyi İptal Et</span>
          </div>
        </div>
      </button>
      <button
        className={getClassNames("menu-item", [
          [selectedRows?.length != 1, "disabled"],
        ])}
        disabled={selectedRows?.length != 1}
        onClick={() => {
          optionsHandler("redirect-outage");
        }}
      >
        <div className="menu-item__tooltip">
          <span>İlgili aksiyon sadece tek bir kesinti için yapılabilir. </span>
        </div>
        <div className="menu-item-text">
          <div className="menu-item-text-title">
            <NavigationSvg />
            <span> Kesintiyi Farklı Birime Yönlendir</span>
          </div>
        </div>
      </button>
      <button
        className={getClassNames("menu-item", [
          [selectedRows?.length < 1, "disabled"],
        ])}
        disabled={selectedRows?.length < 1}
        onClick={() => {
          optionsHandler("planned-outage");
        }}
      >
        <div className="menu-item__tooltip">
          <span>İlgili aksiyon sadece tek bir kesinti için yapılabilir. </span>
        </div>
        <div className="menu-item-text">
          <div className="menu-item-text-title">
            <CheckIconSvg stroke="#475467" />
            <span> Planlı Kesintiyi Onayla</span>
          </div>
        </div>
      </button>
      <button
        className={getClassNames("menu-item", [
          [selectedRows?.length != 1, "disabled"],
        ])}
        disabled={selectedRows?.length != 1}
        onClick={() => {
          optionsHandler("sms");
        }}
      >
        <div className="menu-item__tooltip">
          <span>İlgili aksiyon sadece tek bir kesinti için yapılabilir. </span>
        </div>
        <div className="menu-item-text">
          <div className="menu-item-text-title">
            <EmailSvg />
            <span> Manuel SMS Gönder</span>
          </div>
        </div>
      </button>
      <button
        className={getClassNames("menu-item", [
          [selectedRows?.length < 1, "disabled"],
        ])}
        disabled={selectedRows?.length < 1}
        onClick={() => {
          optionsHandler("archive-notif");
        }}
      >
        <div className="menu-item__tooltip">
          <span>İlgili aksiyon sadece tek bir kesinti için yapılabilir. </span>
        </div>
        <div className="menu-item-text">
          <div className="menu-item-text-title">
            <FolderArchiveSvg />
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
              {selectedRows.length > 0 ? selectedRows.length : ""} Kesinti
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
        submitButtonText={
          modalValues?.type == "cancel-notif" ? "İptal Et" : "Onayla"
        }
        cancelButtonText="Vazgeç"
        footerType="confirmationNotif"
        modalSize="md"
      >
        <CancelNotification
          itemAmount={selectedRows.length}
          notificationText={modalValues?.text}
        />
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
      <Drawer
        isOpen={isDrawerOpen}
        onClose={() => {
          setIsDrawerOpen(false);
        }}
        title={drawerValues?.title}
        hasFooter={drawerValues?.type !== "data"}
        size={drawerValues?.type == "data" ? "lg" : "md"}
        closeBtnText={drawerValues?.type == "energy" ? "Kaydet" : undefined}
        submitBtnText={
          drawerValues?.type == "energy" ? "Enerji Ver" : undefined
        }
      >
        {drawerValues?.type == "data" ? <DetailsDrawer /> : null}
        {drawerValues?.type == "energy" ? <EnergyDrawer /> : null}
        {drawerValues?.type == "redirect-outage" ? <RedirectOutage /> : null}
        {drawerValues?.type != "data" &&
        drawerValues?.type != "energy" &&
        drawerValues?.type != "redirect-outage" ? (
          <DrawerForms drawerValues={drawerValues} />
        ) : null}
      </Drawer>
      <Drawer
        isOpen={treeChartModal}
        onClose={closeDrawer}
        hasFooter={false}
        size={modalSize}
        hasHeader={false}
      >
        <TreeChart
          title="Tek Hat Gösterimi"
          modalSizeHanlder={modalSizeHanlder}
          showZoom={false}
        />
      </Drawer>
    </>
  );
};
