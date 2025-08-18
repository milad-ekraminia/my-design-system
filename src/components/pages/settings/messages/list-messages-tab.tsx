import { EditPenSvg } from "@/assets/icons/edit-pen-svg";
import { TrashSvg } from "@/assets/icons/trash-svg";
import { getClassNames } from "@/helpers/get-class-names";
interface MessagesTabSectionProps {
  handleChosenSms: (sms: string) => void;
  listTab: any;
  isLoading: any;
  setShowDelete: any;
  setShowEdit: any;
}
export const ListMessagesTab = ({
  handleChosenSms,
  listTab,
  isLoading,
  setShowDelete,
  setShowEdit,
}: MessagesTabSectionProps) => {
  return (
    <>
      <h3 className="title">Hazır Şablonlar</h3>
      {!isLoading && listTab?.responseList?.length > 0
        ? listTab?.responseList?.map((item: any) => (
            <button
              className={getClassNames("message-item", [
                [item?.isActive, "active"],
              ])}
              key={item.id}
              onClick={() => {
                handleChosenSms(item);
              }}
            >
              <p className="message-text">{item.content}</p>
              <div className="actions">
                <button
                  onClick={() => {
                    setShowEdit(true);
                  }}
                >
                  <EditPenSvg stroke="#1570EF" />
                </button>
                <button
                  onClick={() => {
                    setShowDelete(true);
                  }}
                >
                  <TrashSvg stroke="#D92D20" />
                </button>
              </div>
            </button>
          ))
        : "no data"}
      {isLoading ? "loading" : ""}
    </>
  );
};
