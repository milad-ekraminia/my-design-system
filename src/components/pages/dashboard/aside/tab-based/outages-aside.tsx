import AreaChart from "@/components/ui/charts/area-chart";
import SideChartContainer from "../side-chart-container";
import DateInput from "@/components/ui/input/date-input/date-input";

const OutagesAside = () => {
  const data = [31, 40, 15, 60, 40, 30, 35];
  const categories = [
    "Oca 22",
    "Oca 23",
    "Oca 24",
    "Oca 25",
    "Oca 26",
    "Oca 27",
    "Oca 28",
  ];
  return (
    <>
      <SideChartContainer
        title="Günlere Göre Plansız Kesinti"
        options={
          <DateInput
            dateFormat="MMMM dd"
            onChange={() => {}}
            range
          />
        }
        // options={<SelectInput options={[]} placeholder="Kas 10 - Kas 17" />}
      >
        <AreaChart data={data} categories={categories} />
      </SideChartContainer>
      <div className="dashboard-aside__line"></div>
      <SideChartContainer
        title="Günlere Göre Planlı Kesinti"
        options={
          <DateInput
            dateFormat="MMMM dd"
            hasTime={false}
            onChange={() => {}}
            range
          />
        }
      >
        <AreaChart data={data} categories={categories} />
      </SideChartContainer>
    </>
  );
};

export default OutagesAside;
