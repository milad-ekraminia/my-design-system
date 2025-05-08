import SelectInput from "@/components/ui/input/select-input/select-input";
import { TextArea } from "@/components/ui/input/textarea/textarea";
import {
  cancelationReasonsOptions
} from "@/helpers/data/notification";
import { useNotifcation } from "@/hooks/notifications";
import { openDrawer } from "@/store/app/drawer-slice";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
interface NotificationCancelationProps {
  selectedRows: number[];
  cancelationStep: number;
  handleCancel: () => void;
  formValues: { reason: number; description: string };
  setFormValues: React.Dispatch<
    React.SetStateAction<{ reason: number; description: string }>
  >;
  chosenRows: number[];
  setChosenRows: React.Dispatch<React.SetStateAction<number[]>>;
}
const NotificationCancelation = ({
  selectedRows,
  cancelationStep,
  handleCancel,
  setFormValues,
  chosenRows,
  setChosenRows,
}: NotificationCancelationProps) => {
  const dispatch = useDispatch();
  const { data } = useNotifcation();

  const cancellationData = data?.data?.items?.filter((item) =>
    selectedRows?.includes(item?.notificationID)
  );

  useEffect(() => {
    if (cancellationData?.length > 0) {
      setChosenRows([...cancellationData.map((row) => row?.notificationID)]);
    }
  }, [cancellationData, setChosenRows]);

  // const handleRowClick = () => {
  //   dispatch(openDrawer({ title: "TBC524", type: "notification" }));
  // };
  // const notificationColumns = notificationColumnsConfig(handleRowClick);

  // const selectRowsHandler = (id: number, isAll = false) => {
  //   if (isAll) {
  //     if (chosenRows?.length === cancellationData?.length) {
  //       deselectAllRows();
  //     } else {
  //       selectAllRows();
  //     }
  //   } else {
  //     if (chosenRows?.includes(id)) {
  //       setChosenRows(chosenRows?.filter((rowId) => rowId !== id));
  //     } else {
  //       setChosenRows([...chosenRows, id]);
  //     }
  //   }
  // };
  // const selectAllRows = () => {
  //   setChosenRows(cancellationData?.map((row) => row?.notificationID));
  // };
  // const deselectAllRows = () => {
  //   setChosenRows([]);
  // };
  const handleIdClick = () => {
    dispatch(openDrawer({ title: "TBC524", type: "notification" }));
    handleCancel();
  };
  const handleChange = (key: "reason" | "description", value: string) => {
    setFormValues((prev) => ({
      ...prev,
      [key]: value,
    }));
  };
  return (
    <div className="notification-cancelation">
      {cancelationStep === 0 ? (
        <>
          {/* {selectedRows?.length > 1 ? (
            <p className="notification-cancelation__description">
              Seçtiğiniz bildirimlerin iptal edilmesi durumunda aşağida
              belirtilen bilgiler değişecektır. Onalıyor musunuz?
            </p>
          ) : ( */}
          <p className="notification-cancelation__description">
            {/* Seçtiğiniz{" "} */}

            {
              selectedRows && selectedRows?.length > 1 ?
                <div className="notification-cancelation__description-button-list">
                  {
                    selectedRows?.map((row, index) => (
                      <div key={row}>
                        <button
                          className="notification-cancelation__description-item-id"
                          onClick={handleIdClick}
                        >
                          {row}
                        </button>{index !== selectedRows?.length - 1 && <span>, </span>}
                      </div>
                    ))
                  }
                </div> :
                <button
                  className="notification-cancelation__description-item-id"
                  onClick={handleIdClick}
                >
                  {selectedRows?.[0]}
                </button>
            }
            {
              selectedRows && selectedRows?.length > 1 ?
                "numaralı bildirimler iptal edilecektir. Onaylıyor musunuz?" : "numaralı bildirim iptal edilecektir. Onaylıyor musunuz?"
            }
          </p>

          {/* <Table
            data={interuptionsNotificationData}
            columns={interuptionsNotificationColumn}
            hasPagination={false}
          /> */}
          {/* {selectedRows?.length > 1 ? (
            <div className="notification-cancelation__list">
              <span className="notification-cancelation__list-title">
                Bildirim Listesi
              </span>
              <Table
                data={cancellationData}
                columns={notificationColumns}
                hasPagination={false}
                hasCheckbox={true}
                selectRowsHandler={selectRowsHandler}
                selectedRows={chosenRows}
                idKey="notificationID"
              />
            </div>
          ) : null} */}
        </>
      ) : (
        <div className="notification-cancelation__reason">
          <SelectInput
            placeholder="İptal Nedeni seçiniz"
            label="İptal Nedeni"
            options={cancelationReasonsOptions ?? []}
            setValue={(value: string) => handleChange("reason", value)}
          />
          <TextArea
            label="Açıklama"
            placeholder="Metin giriniz."
            textAreaHandler={(e) => handleChange("description", e.target.value)}
          />
        </div>
      )}
    </div>
  );
};

export default NotificationCancelation;
