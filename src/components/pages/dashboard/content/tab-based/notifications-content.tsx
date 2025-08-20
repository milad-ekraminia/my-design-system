import Table from "@/components/ui/Table/table";
import {
  districts,
  notificationCountColumns
} from "@/helpers/data/dashboard";
import { useNotificationSourceSystemCount } from "@/hooks/dashboard";
import { useState } from "react";
import DashboardMap from "../../map-graph/dashboard-map";
import DashboardTableHeader from "../dashboard-table-header";
import { useTableColumns } from "@/hooks/use-table-columns";

const outageLegendItems = [
  { label: "0 Bildirim", color: "#E4E7EC" },
  { label: "0-1k Bildirim", color: "#D1E9FF" },
  { label: "1k-2k Bildirim", color: "#84CAFF" },
  { label: "2k-3k Bildirim", color: "#2E90FA" },
  { label: "+3k Bildirim", color: "#1570EF" },
];

const NotificationsContent = () => {

  const [provinceValue, setProvinceValue] = useState<number>(-1);
  const [cityValue, setCityValue] = useState(-1);

  const { data, isLoading } = useNotificationSourceSystemCount();

  const province = districts.find((elem) => elem.value === provinceValue);

  let filteredList = provinceValue > 0 ?
    data?.find((elem: any) => elem?.city === province?.id)?.districts :
    data ?? [];

  if (cityValue !== -1) {
    filteredList = filteredList?.filter((elem: any) => elem?.district === cityValue);
  }
  const { columnOrder, setColumnOrder, effectiveColumns } = useTableColumns({
    tableName: "dashboardNotificationTable",
    allColumns: notificationCountColumns,
  });
  return (
    <>
      <DashboardMap
        title="Bildirim Sürelerine Göre Toplam Bildirim Sayısı"
        legendItems={outageLegendItems}
        isLoading={isLoading}
        data={data}
      />
      <Table
        data={
          provinceValue === -1
            ? filteredList?.map((elem: any, index: number) => ({
                ...elem,
                id: index + 1,
                name: elem?.city,
                children: elem?.districts?.map((child: any, index: number) => ({
                  ...child,
                  id: index + 1,
                  name: child?.district,
                })),
              }))
            : filteredList?.map((child: any, index: number) => ({
                ...child,
                id: index + 1,
                name: child?.district,
              }))
        }
        columns={effectiveColumns}
        columnOrder={columnOrder}
        setColumnOrder={setColumnOrder}
        isLoading={isLoading}
        renderLoading={() => <div>Loading...</div>}
        maxHeight="290px"
        hasPagination={false}
        headerChildren={
          <DashboardTableHeader
            provinceValue={provinceValue}
            setProvinceValue={setProvinceValue}
            cityValue={cityValue}
            setCityValue={setCityValue}
            data={data}
            title="Bildirim Kaynak Sistem Sayısı"
          />
        }
      />
    </>
  );
};

export default NotificationsContent;
