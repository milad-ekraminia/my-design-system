import { EditPenSvg } from "@/assets/icons/edit-pen-svg";
import { TrashSvg } from "@/assets/icons/trash-svg";
import { Loader } from "@/components/ui/loader/loader";
import { getClassNames } from "@/helpers/get-class-names";
import { NoSmsData } from "./no-sms-data";
interface MessagesTabSectionProps {
  handleChosenSms: (sms: string) => void;
  listTab: any;
  isLoading: any;
  setShowDelete: any;
  setShowEdit: any;
  setShowAddNewMsg: any;
}
export const ListMessagesTab = ({
  handleChosenSms,
  listTab,
  isLoading,
  setShowDelete,
  setShowEdit,
  setShowAddNewMsg,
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
        : null}
      {isLoading ? (
        <div className="loader-wrapper">
          <Loader />
          <span className="">Yükleniyor...</span>
        </div>
      ) : (
        ""
      )}
      {!isLoading && listTab?.responseList?.length < 1 ? (
        <NoSmsData setShowAddNewMsg={setShowAddNewMsg} />
      ) : (
        ""
      )}
    </>
  );
};
