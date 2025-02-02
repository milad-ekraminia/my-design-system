export const dashboardTabs = [
  {
    title: "Genel Bakış",
    value: "overview",
    id: 1,
  },
  {
    title: "Kesintiler",
    value: "outages",
    id: 2,
  },
  {
    title: "Bildirimler",
    value: "notifications",
    id: 3,
  },
];

export const dashboardTabsOverall = [
  {
    displayName: "Anlık",
    value: 1,
    id: 1,
  },
  {
    displayName: "Gunluk",
    value: 2,
    id: 2,
  },
  {
    displayName: "Aylık",
    value: 3,
    id: 3,
  },
  {
    displayName: "Yıllık",
    value: 4,
    id: 4,
  },
];

interface MockCardProps {
  title: string;
  count: number;
  percent: string;
  periodicCount: number;
  chartStatus: "ascending" | "descending";
  id: number;
}

export const dashboardCards: MockCardProps[] = [
  {
    title: "Devam Eden Plansız Kesinti Sayısı",
    count: 360,
    percent: "5%",
    periodicCount: 300,
    chartStatus: "ascending",
    id: 1,
  },
  {
    title: "Devam Eden Planlı Kesinti Sayısı",
    count: 12,
    percent: "10%",
    periodicCount: 5,
    chartStatus: "ascending",
    id: 2,
  },
  {
    title: "Enerjilendirilen Kesinti Sayısı",
    count: 120,
    percent: "10%",
    periodicCount: 130,
    chartStatus: "ascending",
    id: 3,
  },
  {
    title: "Aktif Bildirim Sayısı",
    count: 120,
    percent: "10%",
    periodicCount: 130,
    chartStatus: "descending",
    id: 4,
  },
];

export const dashboardSubscriptionData = {
  time: 30,
  subCount: 260,
  totalCount: 2500,
};

export const dashboardOutageRateData = {
  planned: 22,
  unPlanned: 78,
  time: 78,
};
