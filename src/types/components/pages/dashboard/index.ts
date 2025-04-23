export interface TabComponentsTypes {
  overview: JSX.Element;
  outages: JSX.Element;
  notifications: JSX.Element;
}

export interface TooltipInfoType {
  city: string;
  totalOutages: number;
  plannedOutages: number;
  unplannedOutages: number;
  activeOutages: number;
  totalNotifications: number;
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
