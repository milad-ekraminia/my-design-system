import { AddPlusSvg } from "@/assets/icons/add-plus-svg";
import { TrashSvg } from "@/assets/icons/trash-svg";
import { Button } from "@/components/ui/button/button";
import Tabs from "@/components/ui/tabs/tabs";

import { Message, Messages } from "@/types/components/pages/settings";
import { useState } from "react";
import { MessagesTabSection } from "./messages-tab-section";
import { getClassNames } from "@/helpers/get-class-names";
import { NotificationModal } from "@/components/ui/notification/notification-modal/notification-modal";
import { TextEditorSvg } from "@/assets/icons/text-editor-svg";
import { AddMessageModal } from "../modals/add-message-modal";
import { DangerSvg } from "@/assets/icons/danger-svg";
interface ListMessagesProps {
  handleChosenSms: (sms: Message, section: string) => void;
  chosenSms: Messages;
  title: string;
  type: string;

  tabList: {
    title: string;
    value: string;
    id: number;
  }[];
}
export const ListMessages = ({
  handleChosenSms,
  chosenSms,
  title,
  tabList,
  type,
}: ListMessagesProps) => {
  const [activeTab, setActiveTab] = useState<string>(tabList[0].value);
  const [showAddNewMsg, setShowAddNewMsg] = useState<boolean>(false);
  const [showDelete, setShowDelete] = useState<boolean>(false);
  const handleAddUserCancel = () => {
    setShowAddNewMsg(false);
  };

  const handleAddUserConfirm = () => {
    setShowAddNewMsg(false);
  };
  return (
    <>
      <div className="sms-section__list-messages">
        <div className="sms-section__list-messages-header">
          <div className="info">
            <h3 className="title">{title}</h3>
            <span className="description">Şablonları</span>
          </div>
          <div
            className={getClassNames("actions", [
              [!!chosenSms[activeTab], "active"],
            ])}
          >
            <Button
              variant="secondary"
              disabled={!chosenSms[activeTab]}
              leftIcon={
                <TrashSvg stroke={chosenSms[activeTab] ? "#fff" : "#98A2B3"} />
              }
              onClick={() => setShowDelete(true)}
            >
              Sil
            </Button>
            <Button
              variant="primary"
              leftIcon={<AddPlusSvg />}
              onClick={() => setShowAddNewMsg(true)}
            >
              Yeni Şablon
            </Button>
          </div>
        </div>
        <div className="sms-section__list-messages-tabs">
          <Tabs
            activeTab={activeTab}
            tabs={tabList}
            onTabClick={setActiveTab}
          />
        </div>
        <div className="sms-section__list-messages-content">
          <MessagesTabSection
            chosenSms={chosenSms}
            handleChosenSms={handleChosenSms}
            activeTab={activeTab}
          />
        </div>
      </div>
      <NotificationModal
        isOpen={showAddNewMsg}
        onClose={() => {
          setShowAddNewMsg(false);
        }}
        title={"Yeni Kullanıcı Ekleme"}
        onConfirm={handleAddUserConfirm}
        onCancel={handleAddUserCancel}
        submitButtonText="Kaydet"
        cancelButtonText="Vazgeç"
        footerType="addNotif"
        icon={<TextEditorSvg />}
      >
        <AddMessageModal type={type} />
      </NotificationModal>
      <NotificationModal
        isOpen={showDelete}
        onClose={() => setShowDelete(false)}
        title={"UYARI"}
        onConfirm={() => setShowDelete(false)}
        onCancel={() => setShowDelete(false)}
        submitButtonText="Sil"
        cancelButtonText="Vazgeç"
        footerType="confirmationError"
        icon={<DangerSvg />}
      >
        <p className="sms-delete-body">
          Şablon silinecektir. Onaylıyor musunuz?{" "}
        </p>
      </NotificationModal>
    </>
  );
};
