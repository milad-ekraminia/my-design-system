import Card from "@/components/ui/cards/card";
import CardsWrapper from "@/components/ui/cards/cards-wrapper/cards-wrapper";
import { calculateChange } from "@/helpers/calculateChange";
import { getTodayDate } from "@/helpers/get-today-date";
import { useOutageCards } from "@/hooks/outage";

const OutageCards = () => {
  const response = useOutageCards({
    referenceDate: getTodayDate("-"),
    dateType: 2,
  });

  const cardConfigs = [
    {
      key: "activeUnplannedOutage",
      title: "Devam Eden Plansız Kesinti Sayısı",
      current: response?.activeUnplannedOutage?.data?.unplannedOutage,
      previous: response?.activeUnplannedOutage?.data?.previousUnplannedOutage,
    },
    {
      key: "activePlannedOutage",
      title: "Devam Eden Planlı Kesinti Sayısı",
      current: response?.activePlannedOutage?.data?.plannedOutage,
      previous: response?.activePlannedOutage?.data?.previousPlannedOutage,
    },
    {
      key: "energizedOutage",
      title: "Enerjilendirilen Kesinti Sayısı",
      current: response?.energizedOutage?.data?.energizedOutage,
      previous: response?.energizedOutage?.data?.previousEnergizedOutage,
    },
  ];

  console.log("response : ", response)
  return (
    <CardsWrapper variant="notification-outage">
      {cardConfigs.map(({ key, title, current, previous }) => {
        if (current == null || previous == null) return null;

        const { percentageChange, isIncrease } = calculateChange(current, previous);

        return (
          <Card
            key={key}
            title={title}
            count={current}
            periodicCount={previous}
            percent={percentageChange}
            chartStatus={isIncrease}
          />
        );
      })}
    </CardsWrapper>
  );
};

export default OutageCards;
