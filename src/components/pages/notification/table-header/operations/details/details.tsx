import { AlertSvg } from "@/assets/icons/alert-svg";
import { PinSvg } from "@/assets/icons/pin-svg";
import Table from "@/components/ui/Table/table";
import {
  notificationDetailsData,
  notificationDetailsLocationData,
  notificationDetailsTableColumn,
  notificationDetailsTableData,
} from "@/helpers/data/notification";
import { useTableColumns } from "@/hooks/use-table-columns";
import { useSelector } from "react-redux";

const Details = () => {
  const { columnOrder, setColumnOrder, effectiveColumns } = useTableColumns({
    tableName: "notificationDetailsTable",
    allColumns: notificationDetailsTableColumn,
  });
  const { rowData } = useSelector((state: any) => state.drawer);
  return (
    <div className="data-details">
      <div className="data-details__item">
        <div className="data-details__item-header">
          <div className="icon">
            <AlertSvg stroke="#1570EF" />
          </div>
          <span className="title">Detay bilgisi</span>
        </div>
        <div className="data-details__item-body">
          {notificationDetailsData?.map((item) => (
            <div className="item" key={item?.id}>
              <span className="title">{item?.title}</span>
              <span className="value">{rowData?.[item?.value] ?? "-"}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="data-details__item">
        <div className="data-details__item-header">
          <div className="icon">
            <PinSvg stroke="#1570EF" />
          </div>
          <span className="title">Lokasyon Detaylar</span>
        </div>
        <div className="data-details__item-body">
          {notificationDetailsLocationData?.map((item) => (
            <div className="item" key={item?.id}>
              <span className="title">{item?.title}</span>
              <span className="value">{rowData?.[item?.value] ?? "-"}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="notification-detail-table">
        <Table
          data={notificationDetailsTableData}
          columns={effectiveColumns}
          headerChildren={
            <div className="data-details__table-header">
              <h2 className="title">Log</h2>
            </div>
          }
          columnOrder={columnOrder}
          setColumnOrder={setColumnOrder}
        />
      </div>
    </div>
  );
};

export default Details;
