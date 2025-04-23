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

export type District = {
  displayName : string,
  value : number,
  id : number,
}

export const districts: District[] = [
  { displayName: "Şanliurfa", value: 1, id: 1 },
  { displayName: "Diyarbakir", value: 2, id: 2 },
  { displayName: "Mardin", value: 3, id: 3 },
  { displayName: "Batman", value: 4, id: 4 },
  { displayName: "Siirt", value: 5, id: 5 },
  { displayName: "Şirnak", value: 6, id: 6 },
];

export const dashboardTabsOverall = [
  {
    displayName: "Anlık",
    value: 1,
    id: 1,
  },
  {
    displayName: "Aylık",
    value: 2,
    id: 2,
  },
  {
    displayName: "Yıllık",
    value: 3,
    id: 3,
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
export const diyarbakirNotificationMockData = {
  kulp: { value: 0 },
  lice: { value: 0 },
  hazro: { value: 800 },
  silvan: { value: 1200 },
  bismil: { value: 1800 },
  kocakoy: { value: 2200 },
  hani: { value: 0 },
  dicle: { value: 600 },
  sur: { value: 2000 },
  cinar: { value: 950 },
  egil: { value: 0 },
  yenisehir: { value: 150 },
  baglar: { value: 100 },
  kayapinar: { value: 150 },
  ergani: { value: 250 },
  cermik: { value: 500 },
  congus: { value: 700 },
};
export const diyarbakirOutageMockData = {
  kulp: { value: 5 },
  lice: { value: 0 },
  hazro: { value: 0.5 },
  silvan: { value: 0 },
  bismil: { value: 5 },
  kocakoy: { value: 11 },
  hani: { value: 3 },
  dicle: { value: 1 },
  sur: { value: 8 },
  cinar: { value: 0 },
  egil: { value: 12 },
  yenisehir: { value: 20 },
  baglar: { value: 5 },
  kayapinar: { value: 8 },
  ergani: { value: 6 },
  cermik: { value: 8 },
  congus: { value: 1 },
};
export const mardinNotificationMockData = {
  dargecit: { value: 0 },
  midyat: { value: 0 },
  nusaybin: { value: 800 },
  savur: { value: 1200 },
  omerli: { value: 1800 },
  yesilli: { value: 2200 },
  artuklu: { value: 0 },
  mazidagi: { value: 600 },
  kiziltepe: { value: 2000 },
  derik: { value: 950 },
};
export const mardinOutageMockData = {
  dargecit: { value: 5 },
  midyat: { value: 0 },
  nusaybin: { value: 0.5 },
  savur: { value: 0 },
  omerli: { value: 5 },
  yesilli: { value: 11 },
  artuklu: { value: 3 },
  mazidagi: { value: 1 },
  kiziltepe: { value: 8 },
  derik: { value: 0 },
};
export const batmanNotificationMockData = {
  sason: { value: 0 },
  kozluk: { value: 0 },
  besiri: { value: 800 },
  batmanMerkezi: { value: 1200 },
  hasankeyf: { value: 1800 },
  gercus: { value: 2200 },
};
export const batmanOutageMockData = {
  sason: { value: 5 },
  kozluk: { value: 0 },
  besiri: { value: 0.5 },
  batmanMerkezi: { value: 0 },
  hasankeyf: { value: 5 },
  gercus: { value: 11 },
};
export const siirtNotificationMockData = {
  pervari: { value: 0 },
  sirvan: { value: 0 },
  tillo: { value: 800 },
  eruh: { value: 1200 },
  siirtMerkezi: { value: 1800 },
  kurtalan: { value: 2200 },
  baykan: { value: 2200 },
};
export const siirtOutageMockData = {
  pervari: { value: 5 },
  sirvan: { value: 0 },
  tillo: { value: 0.5 },
  eruh: { value: 0 },
  siirtMerkezi: { value: 5 },
  kurtalan: { value: 11 },
  baykan: { value: 11 },
};
export const sirnakNotificationMockData = {
  beytussebap: { value: 0 },
  uludere: { value: 50 },
  silopi: { value: 800 },
  sirnakMerkezi: { value: 1200 },
  cizre: { value: 1800 },
  guclukonak: { value: 2200 },
  idil: { value: 2200 },
};
export const sirnakOutageMockData = {
  beytussebap: { value: 5 },
  uludere: { value: 3 },
  silopi: { value: 0.5 },
  sirnakMerkezi: { value: 0 },
  cizre: { value: 5 },
  guclukonak: { value: 11 },
  idil: { value: 11 },
};
