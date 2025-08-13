export type OutageItemType = {
  outageId: number;
  startTime: string; // ISO datetime
  endTime: string; // sometimes "0001-01-01T00:00:00", still string
  durationInHours: number | null;
  description: string | null;
  status: number;
  sourceLevelCode: number;
  outageType: number;
  triggerType: string | null;
  createdAt: string;
  updatedAt: string;
  outageSource: string | null;
  reason: string | null;
  cause: string | null;
  ompId: number;
  wfmExternalId: string | null;
  city: string;
  district: string;
  neighborhood: string;
  street: string | null;
  plannedOutageReason: string | null;
  plannedStart: string | null;
  plannedEnd: string | null;
  gisId: string;
  stationName: string;
  componentName: string | null;
  notificationSource: string | null;
  mainStep: string | null;
  step: string | null;
  totalAffectedSubscribers: number;
};
