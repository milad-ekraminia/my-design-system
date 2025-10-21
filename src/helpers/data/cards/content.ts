// src/constants/card-labels.ts
export type LabelGroup =
  | "notification"
  | "unplanned-outage"
  | "energized-outage"
  | "default";

type LabelMap = Record<string, string>;

export const CARD_LABELS: Record<LabelGroup, LabelMap> = {
  notification: {
    scada: "SCADA",
    osos: "OSOS",
    crm: "CRM",
    crM_TESISATLI: "CRM - Tesisatlı",
    crM_TESISATSIZ: "CRM - Tesisatsız",
  },
  "unplanned-outage": {
    dagitimAG: "AG",
    dagitimOG: "OG",
    iletim: "İletim",
  },
  "energized-outage": {
    dagitimAG: "AG",
    dagitimOG: "OG",
    iletim: "İletim",
  },
  default: {},
};
