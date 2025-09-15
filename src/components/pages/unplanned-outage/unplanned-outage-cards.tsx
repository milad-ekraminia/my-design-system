import { EnergizedCardOutageSvg } from "@/assets/icons/energized-card-outage-svg";
import { FolderArchiveSvg } from "@/assets/icons/folder-archive-svg";
import { UnplannedCardSVG } from "@/assets/icons/unplanned-card-svg";
import CardWithLoader from "@/components/ui/cards/card-with-loader";
import CardsWrapper from "@/components/ui/cards/cards-wrapper/cards-wrapper";
import { NewCard } from "@/components/ui/cards/new-card";
import { calculateChange } from "@/helpers/calculateChange";
import { getTodayDate } from "@/helpers/get-today-date";
import { useUnplannedOutageCards } from "@/hooks/unPlanned-outage";
import { useTabContext } from "@/providers/dashboard-tabs/tabs-context";

const UnplannedOutageCards = () => {
  const context = useTabContext();
  const response = useUnplannedOutageCards({
    referenceDate: getTodayDate("-"),
    dateType: context?.activePeriod ?? 1,
  });

  const cardConfigs = [
    {
      key: "activeUnplannedOutage",
      title: "Devam Eden Plansız Kesinti Sayısı",
      loader: response?.activeUnplannedOutage?.isLoading,
      current: response?.activeUnplannedOutage?.data?.unplannedOutage,
      previous: response?.activeUnplannedOutage?.data?.previousUnplannedOutage,
      icon: <UnplannedCardSVG width="48" height="48" stroke="#F97066" />,
      theme: "redGreen",
    },
    {
      key: "energizedOutage",
      title: "Enerjilendirilen Kesinti Sayısı",
      loader: response?.energizedOutage?.isLoading,
      current: response?.energizedOutage?.data?.energizedOutage,
      previous: response?.energizedOutage?.data?.previousEnergizedOutage,
      icon: <EnergizedCardOutageSvg width="48" height="48" stroke="#FDB022" />,
      theme: "yellowwithred",
    },
    {
      key: "archiveOutageCount",
      title: "Arşivlenen Kesinti Sayısı",
      loader: response?.archiveOutageCount?.isLoading,
      current: response?.archiveOutageCount?.data?.archievedOutage,
      previous: response?.archiveOutageCount?.data?.previousArchievedOutage,
      icon: <FolderArchiveSvg width="48" height="48" stroke="#9B8AFB" />,
      theme: "justpurple",
    },
  ];

  return (
    <CardsWrapper variant="notification-outage">
      {cardConfigs.map(
        ({ key, title, current, previous, loader, icon, theme }) => {
          if (loader) return <CardWithLoader key={key} />;
          // if (current == null || previous == null) return null;

          const { percentageChange, isIncrease } = calculateChange(
            current,
            previous
          );

          return (
            <NewCard
              key={key}
              title={title}
              count={current}
              periodicCount={previous ?? 0}
              percent={percentageChange}
              chartStatus={isIncrease}
              svgIcon={icon}
              theme={theme}
            />
            // <Card
            //   key={key}
            //   title={title}
            //   count={current}
            //   periodicCount={previous ?? 0}
            //   percent={percentageChange}
            //   chartStatus={isIncrease}
            //   svgIcon={icon}
            // />
          );
        }
      )}
    </CardsWrapper>
  );
};

export default UnplannedOutageCards;
