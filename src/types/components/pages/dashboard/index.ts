import { JSX } from "react";

export interface TabComponentsTypes {
  overview: JSX.Element;
  outages: JSX.Element;
  notifications: JSX.Element;
}
type DistrictData = {
  ilce: string;
  totalOutageCount: number;
  plannedOutageCount: number;
  unplannedOutageCount: number;
  activeOutageCount: number;
  totalNotifications: number;
};

export type ProvinceData = {
  il: string;
  totalOutageCount: number;
  plannedOutageCount: number;
  unplannedOutageCount: number;
  activeOutageCount: number;
  totalNotifications: number;
  ilceler: DistrictData[];
};

export type OutageSummary = ProvinceData[];
export interface TooltipInfoType {
  city: string;
  totalOutageCount?: number;
  plannedOutageCount?: number;
  unplannedOutageCount?: number;
  activeOutageCount?: number;
  totalNotifications?: number;
}

export interface OverviewTooltipDataType {
  x: number;
  y: number;
  info: TooltipInfoType;
}

export interface GeneralTooltipDataType {
  x: number;
  y: number;
  info: string | number;
}

export interface MapGraphCustomLegendItemsProps {
  label: string;
  color: string;
}

export interface DistrictsProps {
  district: string;
  totalNotifications: number;
  scadaNotifications: number;
  ososNotifications: number;
  crmNotifications: number;
}

export interface DataProps {
  city: string;
  districts: DistrictsProps[];
  totalCityNotifications: number;
}
export interface DashboardMapProps {
  title: string;
  legendItems: MapGraphCustomLegendItemsProps[];
  isLoading: boolean;
  data: OutageSummary | undefined;
}
export type unPlannedOutageCard = {
  unplannedOutage: number;
  previousUnplannedOutage: number;
};
export type PlannedOutageCard = {
  plannedOutage: number;
  previousPlannedOutage: number;
};
export type NotificationCard = {
  activeNotificationCount: number;
  previousNotificationCount: number;
};
export type EnergizedOutageCard = {
  energizedOutage: number;
  previousEnergizedOutage: number;
};
