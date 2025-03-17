import SelectInput from "@/components/ui/input/select-input/select-input";
import { TextArea } from "@/components/ui/input/textarea/textarea";
import Table from "@/components/ui/Table/table";
import {
  cancelationReasonsOptions,
  interuptionsNotificationColumn,
  interuptionsNotificationData,
  notificationCancelationColumn,
  notificationCancelationData,
} from "@/helpers/data/notification";
import { openDrawer } from "@/store/app/drawer-slice";
import { useState } from "react";
import { useDispatch } from "react-redux";
interface NotificationCancelationProps {
  selectedRows: number[];
  cancelationStep: number;
  handleCancel: () => void;
}
const NotificationCancelation = ({
  selectedRows,
  cancelationStep,
  handleCancel,
}: NotificationCancelationProps) => {
  const dispatch = useDispatch();

  const [chosenRows, setChosenRows] = useState<number[]>([
    ...notificationCancelationData.map((row) => row.id),
  ]);

  const selectRowsHandler = (id: number, isAll = false) => {
    if (isAll) {
      if (chosenRows.length === notificationCancelationData.length) {
        deselectAllRows();
      } else {
        selectAllRows();
      }
    } else {
      if (chosenRows.includes(id)) {
        setChosenRows(chosenRows.filter((rowId) => rowId !== id));
      } else {
        setChosenRows([...chosenRows, id]);
      }
    }
  };
  const selectAllRows = () => {
    setChosenRows(notificationCancelationData.map((row) => row.id));
  };
  const deselectAllRows = () => {
    setChosenRows([]);
  };
  const handleIdClick = () => {
    dispatch(openDrawer({ title: "TBC524", type: "notification" }));
    handleCancel()
  };
  return (
    <div className="notification-cancelation">
      {cancelationStep === 0 ? (
        <>
          {selectedRows?.length > 1 ? (
            <p className="notification-cancelation__description">
              Seçtiğiniz bildirimlerin iptal edilmesi durumunda aşağida
              belirtilen bilgiler değişecektır. Onalıyor musunuz?
            </p>
          ) : (
            <p className="notification-cancelation__description">
              Seçtiğiniz{" "}
              <button
                className="notification-cancelation__description-item-id"
                onClick={handleIdClick}
              >
                1234
              </button>{" "}
              nolu bildirimin iptal edilmesi durumunda aşağida belirtilen
              bilgiler değişecektır. Onalıyor musunuz?
            </p>
          )}
          <Table
            data={interuptionsNotificationData}
            columns={interuptionsNotificationColumn}
            hasPagination={false}
          />
          {selectedRows?.length > 1 ? (
            <div className="notification-cancelation__list">
              <span className="notification-cancelation__list-title">
                Bildirim Listesi
              </span>
              <Table
                data={notificationCancelationData}
                columns={notificationCancelationColumn}
                hasPagination={false}
                hasCheckbox={true}
                selectRowsHandler={selectRowsHandler}
                selectedRows={chosenRows}
              />
            </div>
          ) : null}
        </>
      ) : (
        <div className="notification-cancelation__reason">
          <SelectInput
            placeholder="İptal Nedeni seçiniz"
            label="İptal Nedeni"
            setValue={() => {}}
            options={cancelationReasonsOptions ?? []}
          />
          <TextArea label="Açıklama" placeholder="Metin giriniz." />
        </div>
      )}
    </div>
  );
};

export default NotificationCancelation;
