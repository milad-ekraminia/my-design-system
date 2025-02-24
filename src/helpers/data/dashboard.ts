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

export const districts = [
  { displayName: "Şanlıurfa", value: 1, id: 1 },
  { displayName: "Diyarbakır", value: 2, id: 2 },
  { displayName: "Mardin", value: 3, id: 3 },
  { displayName: "Batman", value: 4, id: 4 },
  { displayName: "Siirt", value: 5, id: 5 },
  { displayName: "Şırnak", value: 6, id: 6 },
];

export const dashboardTabsOverall = [
  {
    displayName: "Anlık",
    value: 1,
    id: 1,
  },
  {
    displayName: "Günlük",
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
    title: "Devam Eden Plansız Kesinti",
    count: 360,
    percent: "5%",
    periodicCount: 300,
    chartStatus: "ascending",
    id: 1,
  },
  {
    title: "Devam Eden Planlı Kesinti",
    count: 12,
    percent: "10%",
    periodicCount: 5,
    chartStatus: "ascending",
    id: 2,
  },
  {
    title: "Enerjilendirilen Kesinti",
    count: 120,
    percent: "10%",
    periodicCount: 130,
    chartStatus: "ascending",
    id: 3,
  },
  {
    title: "Aktif Bildirim",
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
  time: 30,
};

export const dashboardNotificationsRateData = {
  tesisatlı: 1500,
  tesisatsız: 420,
  time: 78,
};
export const outagesCountMockaData = [
  {
    id: 1,
    name: "Diyarbakır",
    period0: 87,
    period1: 70,
    period2: 24,
    period5: 10,
    period10: 3,
    children: [
      {
        id: 2,
        name: "Kulp",
        period0: 7,
        period1: 30,
        period2: 77,
        period5: 69,
        period10: 20,
      },
      {
        id: 3,
        name: "Lice",
        period0: 10,
        period1: 87,
        period2: 93,
        period5: 56,
        period10: 44,
      },
      {
        id: 4,
        name: "Hani",
        period0: 15,
        period1: 34,
        period2: 67,
        period5: 100,
        period10: 15,
      },
      {
        id: 5,
        name: "Dicle",
        period0: 5,
        period1: 69,
        period2: 29,
        period5: 96,
        period10: 78,
      },
      {
        id: 6,
        name: "Merkez",
        period0: 2,
        period1: 34,
        period2: 67,
        period5: 100,
        period10: 15,
      },
    ],
  },
];

export const outagesCountColumns = [
  { header: "İl", accessorKey: "name" },
  { header: "0-1 saat", accessorKey: "period0" },
  { header: "1-2 saat", accessorKey: "period1" },
  { header: "2-5 saat", accessorKey: "period2" },
  { header: "5-10 saat", accessorKey: "period5" },
  { header: "10+ saat", accessorKey: "period10" },
];

export const notificationCountMockaData = [
  {
    id: 1,
    name: "Diyarbakır",
    CRM: 87,
    OSOS: 70,
    SCADA: 24,
    children: [
      {
        id: 2,
        name: "Kulp",
        CRM: 7,
        OSOS: 30,
        SCADA: 77,
      },
      {
        id: 3,
        name: "Lice",
        CRM: 10,
        OSOS: 87,
        SCADA: 93,
      },
      {
        id: 4,
        name: "Hani",
        CRM: 15,
        OSOS: 34,
        SCADA: 67,
      },
      {
        id: 5,
        name: "Dicle",
        CRM: 5,
        OSOS: 69,
        SCADA: 29,
      },
      {
        id: 6,
        name: "Merkez",
        CRM: 2,
        OSOS: 34,
        SCADA: 67,
      },
    ],
  },
];

export const notificationCountColumns = [
  { header: "İl", accessorKey: "name" },
  { header: "CRM", accessorKey: "CRM" },
  { header: "OSOS", accessorKey: "OSOS" },
  { header: "SCADA", accessorKey: "SCADA" },
];

export const overViewMapMockData = [
  {
    areaName: "Şanlıurfa",
    outageRate: 1200,
    activeOutage: 35,
    notificationCount: 20,
    unplannedOutage: 26,
    plannedOutage: 34,
  },
  {
    areaName: "Diyarbakır",
    outageRate: 700,
    activeOutage: 18,
    notificationCount: 12,
    unplannedOutage: 34,
    plannedOutage: 50,
  },
  {
    areaName: "Mardin",
    outageRate: 120,
    activeOutage: 12,
    notificationCount: 26,
    unplannedOutage: 38,
    plannedOutage: 8,
  },
  {
    areaName: "Batman",
    outageRate: 1200,
    activeOutage: 8,
    notificationCount: 20,
    unplannedOutage: 10,
    plannedOutage: 4,
  },
  {
    areaName: "Siirt",
    outageRate: 1600,
    activeOutage: 17,
    notificationCount: 37,
    unplannedOutage: 39,
    plannedOutage: 45,
  },
  {
    areaName: "Şırnak",
    outageRate: 30,
    activeOutage: 20,
    notificationCount: 42,
    unplannedOutage: 12,
    plannedOutage: 14,
  },
];

export const sanliurfaOutageMapMockData = {
  akcakale: { value: 5 },
  birecik: { value: 0 },
  bozova: { value: 0.5 },
  ceylanpinar: { value: 0 },
  eyyubiye: { value: 5 },
  halfeti: { value: 11 },
  haliliye: { value: 3 },
  harran: { value: 1 },
  hilvan: { value: 8 },
  karakopru: { value: 0 },
  siverek: { value: 12 },
  suruc: { value: 20 },
  viransehir: { value: 0 },
};

export const sanliurfaNotificationMockData = {
  akcakale: { value: 0 },
  birecik: { value: 0 },
  bozova: { value: 800 },
  ceylanpinar: { value: 1200 },
  eyyubiye: { value: 1800 },
  halfeti: { value: 2200 },
  haliliye: { value: 0 },
  harran: { value: 600 },
  hilvan: { value: 2000 },
  karakopru: { value: 950 },
  siverek: { value: 0 },
  suruc: { value: 150 },
  viransehir: { value: 400 },
};
