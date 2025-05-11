import Table from "@/components/ui/Table/table";
import {
  districts,
  outagesCountColumns
} from "@/helpers/data/dashboard";
import { useGetOutageByCityWithHourGroup } from "@/hooks/dashboard";
import { useState } from "react";
import DashboardMap from "../../map-graph/dashboard-map";
import DashboardTableHeader from "../dashboard-table-header";

const outageLegendItems = [
  { label: "Sorunsuz", color: "#E4E7EC" },
  { label: "0-1 saat", color: "#D1E9FF" },
  { label: "1-2 saat", color: "#84CAFF" },
  { label: "2-5 saat", color: "#FEC84B" },
  { label: "5-10 saat", color: "#DC6803" },
  { label: "+10 saat", color: "#B42318" },
];

const OutagesContent = () => {
  const [provinceValue, setProvinceValue] = useState<number>(-1);
  const [cityValue, setCityValue] = useState(-1);

  const { data, isLoading } = useGetOutageByCityWithHourGroup();

  const province = districts.find((elem) => elem.value === provinceValue);

  console.log("province : ", province)

  let filteredList = provinceValue > 0 ?
    data?.find((elem: any) => elem?.city === province?.id)?.districts :
    data ?? [];

  if (cityValue !== -1) {
    filteredList = filteredList?.filter((elem: any) => elem?.district === cityValue);
  }

  return (
    <>
      <DashboardMap
        legendItems={outageLegendItems}
        isLoading={isLoading}
        data={data}
        title="Kesinti Sürelerine Göre Toplam Kesinti Sayısı"
      />
      {/* <Table
        data={provinceValue === -1 ? filteredList?.map((elem: any, index: number) => ({
          ...elem,
          id: index + 1,
          name: elem?.city,
          children: elem?.districts?.map((child: any, index: number) => ({
            ...child,
            id: index + 1,
            name: child?.district,
          }))
        })) :
          filteredList?.map((child: any, index: number) => ({
            ...child,
            id: index + 1,
            name: child?.district,
          }))}
        columns={outagesCountColumns}
        isLoading={false}
        renderLoading={() => <div>Loading...</div>}
        maxHeight="150px"
        headerChildren={<DashboardTableHeader
          provinceValue={provinceValue}
          setProvinceValue={setProvinceValue}
          cityValue={cityValue}
          setCityValue={setCityValue}
          data={data}
          title="İllere Göre Kesinti" />}
      /> */}
    </>
  );
};

export default OutagesContent;
