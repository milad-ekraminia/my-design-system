import { AddPlusSvg } from "@/assets/icons/add-plus-svg";
import { Button } from "@/components/ui/button/button";
import Tabs from "@/components/ui/tabs/tabs";
import { useEffect, useState } from "react";
import { getClassNames } from "@/helpers/get-class-names";
import { NotificationModal } from "@/components/ui/notification/notification-modal/notification-modal";
import { TextEditorSvg } from "@/assets/icons/text-editor-svg";
import { AddMessageModal } from "../modals/add-message-modal";
import { DangerSvg } from "@/assets/icons/danger-svg";
import { smsTabs } from "@/helpers/data/settings";
import { SaveSvg } from "@/assets/icons/save-svg";
import { useGetMessageList } from "@/hooks/settings/use-get-message-list";
import { usePostActiveSms } from "@/hooks/settings/use-post-active-sms";
import { ListMessagesTab } from "./list-messages-tab";
import { useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/providers/toast-provider";
interface ListMessagesProps {
  handleChosenSms: (sms: string) => void;
  chosenSms: any;
  setChosenSms: any;
  type: "planned" | "unPlanned";
}
export const ListMessages = ({
  handleChosenSms,
  chosenSms,
  setChosenSms,
  type,
}: ListMessagesProps) => {
  const queryClient = useQueryClient();
  const { showToast } = useToast();
  const [activeTab, setActiveTab] = useState(smsTabs[type][0].value);
  const [showAddNewMsg, setShowAddNewMsg] = useState<boolean>(false);
  const [showDelete, setShowDelete] = useState<boolean>(false);
  const [showEdit, setShowEdit] = useState<boolean>(false);
  const handleAddUserCancel = () => {
    setShowAddNewMsg(false);
  };

  const handleAddUserConfirm = () => {
    setShowAddNewMsg(false);
  };
  const { data, isLoading } = useGetMessageList(Number(activeTab));
  useEffect(() => {
    if (data?.responseList && Array.isArray(data.responseList)) {
      const activeItem = data?.responseList?.find(
        (item: any) => item?.isActive
      );
      setChosenSms(activeItem ?? null);
    } else {
      setChosenSms(null);
    }
  }, [data, activeTab]);
  const mutation = usePostActiveSms();

  const submit = () => {
    const activeItem = data?.responseList?.find((item: any) => {
      return item?.isActive;
    });
    if (chosenSms !== activeItem?.content) {
      mutation?.mutate(
        { templateId: chosenSms?.id },
        {
          onSuccess: (data) => {
            queryClient.invalidateQueries({ queryKey: ["outages"] });
            const { responseMessage, responseStatusCode } = data ?? {};
            if (responseStatusCode === 600) {
              showToast(responseMessage, "success");
            } else {
              showToast("İşleminiz başarıyla gerçekleştirilmiştir.", "success");
            }
          },
          onError: (error: any) => {
            const responseMessage =
              error?.response?.data?.responseMessage ?? "İşlem Başarısız"; // Fallback message

            showToast(responseMessage, "error");
          },
        }
      );
    }
  };

  const isBtnDisabled = () => {
    const activeItem = data?.responseList?.find((item: any) => item?.isActive);
    return activeItem == chosenSms;
  };
  return (
    <>
      <div className="sms-section__list-messages">
        <div className="sms-section__list-messages-header">
          <div className="info">
            <h3 className="title">
              {type == "planned"
                ? "Planlı SMS Ayarları"
                : "Plansız SMS Ayarları"}
            </h3>
            <span className="description">Şablonları</span>
          </div>
          <div className={getClassNames("actions", [[false, "active"]])}>
            <Button
              variant="secondary-color"
              leftIcon={<AddPlusSvg stroke="#175CD3" />}
              onClick={() => setShowAddNewMsg(true)}
            >
              Yeni Şablon
            </Button>
            <Button
              variant="secondary"
              leftIcon={<SaveSvg />}
              onClick={submit}
              disabled={isBtnDisabled()}
            >
              Kaydet
            </Button>
          </div>
        </div>
        <div className="sms-section__list-messages-tabs">
          <Tabs
            activeTab={activeTab}
            tabs={smsTabs[type]}
            onTabClick={setActiveTab}
          />
        </div>
        <div className="sms-section__list-messages-content">
          <ListMessagesTab
            handleChosenSms={handleChosenSms}
            isLoading={isLoading}
            listTab={data}
            setShowDelete={setShowDelete}
            setShowEdit={setShowEdit}
            setShowAddNewMsg={setShowAddNewMsg}
          />
        </div>
      </div>
      <NotificationModal
        isOpen={showAddNewMsg}
        onClose={() => {
          setShowAddNewMsg(false);
        }}
        title={"Yeni Şablon Ekle"}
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
        isOpen={showEdit}
        onClose={() => {
          setShowEdit(false);
        }}
        title={"Şablon Düzenle"}
        onConfirm={handleAddUserConfirm}
        onCancel={handleAddUserCancel}
        submitButtonText="Kaydet"
        cancelButtonText="Vazgeç"
        footerType="addNotif"
        icon={<TextEditorSvg />}
      >
        <AddMessageModal type={type} item={showEdit} />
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
          Şablonu silmek istediğinizden emin misiniz?
        </p>
      </NotificationModal>
    </>
  );
};
