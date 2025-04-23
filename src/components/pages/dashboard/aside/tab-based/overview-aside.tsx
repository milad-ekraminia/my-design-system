import AreaChart from "@/components/ui/charts/area-chart";
import DonutChart from "@/components/ui/charts/donut-chart";
import SelectInput from "@/components/ui/input/select-input/select-input";
import Toggle from "@/components/ui/input/toggle-button/Toggle";
import { Loader } from "@/components/ui/loader/loader";
import { districts } from "@/helpers/data/dashboard";
import { useAsideChartApi } from "@/hooks/dashboard";
import { useTabContext } from "@/providers/dashboard-tabs/tabs-context";
import { useEffect, useState } from "react";
import SideChartContainer from "../side-chart-container";

const OverviewAside = () => {
  const [isNotification, setIsNotification] = useState<boolean>(false);

  const [donutChartSeries, setDonutChartSeries] = useState<number[]>([])

  const areaChartTitle = isNotification
    ? "Bildirim Kaynak Sistem Sayısı"
    : "Kesinti Kaynak Sistem Oranı";

  const legendTitle = isNotification ? "Bildirim Sayısı" : "Kesinti Sayısı";
  const data = [
    22, 50, 30, 10, 50, 44, 10, 20, 30, 44, 70, 25, 44, 55, 57, 56, 61, 58, 63,
    60, 66, 12, 42, 62, 50,
  ];
  const categories = [
    "0",
    "1",
    "2",
    "3",
    "4",
    "5",
    "6",
    "7",
    "8",
    "9",
    "10",
    "11",
    "12",
    "13",
    "14",
    "15",
    "16",
    "17",
    "18",
    "19",
    "20",
    "21",
    "22",
    "23",
    "24",
  ];

  const context = useTabContext();
  const response = useAsideChartApi({
    referenceDate: context?.activeDate,
    dateType: context?.activePeriod ?? 2,
  });

  useEffect(() => {
    if (response?.getNotificationSourceRateResponse?.data) {
      const data = response?.getNotificationSourceRateResponse?.data
      if (isNotification) {
        setDonutChartSeries([Number(data?.crmNotificationCount) || 0, Number(data?.ososNotificationCount) || 0, Number(data?.scadaNotificationCount) || 0])
      } else {
        setDonutChartSeries([Number(data?.crmOutageCount) || 0, Number(data?.ososOutageCount) || 0, Number(data?.scadaOutageCount) || 0])
      }
    }
  }, [response?.getNotificationSourceRateResponse?.data, isNotification])

  return (
    <>
      <SideChartContainer
        title={areaChartTitle}
        options={
          <Toggle
            hasColorChange={false}
            isOn={isNotification}
            setIsOn={setIsNotification}
          />
        }
      >
        {
          response?.getNotificationSourceRateResponse?.isLoading ? <Loader /> :
            <DonutChart
              series={donutChartSeries}
              stats={donutChartSeries}
              title={legendTitle}
            />
        }

      </SideChartContainer>
      <div className="dashboard-aside__line"></div>
      <SideChartContainer
        title="Saatlere Göre Kesinti Sayısı"
        options={
          <SelectInput
            selected={2}
            options={districts}
            placeholder="Diyarbakır"
          />
        }
      >
        <AreaChart data={data} categories={categories} curveType={"smooth"} />
      </SideChartContainer>
    </>
  );
};

export default OverviewAside;
