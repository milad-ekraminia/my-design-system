type MonitoringSystemInfoDetail = {
  monitoringSystemPrefix: string;
  monitoringSystemName: string;
};

type MonitoringSystemInfoList = {
  monitoringSystemInfoDetails: MonitoringSystemInfoDetail[];
};

export type TreeNode = {
  id: string;
  name: string | null;
  description: string;
  ompStationName: string | null;
  feedingTypeString: string;
  treeLevel: number;
  stationType: string;
  stationSubType: string;
  nodeName: string | null;
  type: string;
  version: number;
  lastCutNotificationID: number;
  lastCutNotificationDateTime: string; // ISO string
  lastGiveNotificationID: number;
  lastGiveNotificationDateTime: string; // ISO string
  hasEnergy: boolean;
  mainOrSubOutage: number;
  subOutageId: number;
  parentId: string;
  monitoringSystemId: number;
  feedingType: number;
  installationCount: number;
  isLastOG: boolean;
  isCheckEnergyState: boolean;
  monitoringSystemInfoList: MonitoringSystemInfoList;
};

// For an array of these nodes:
export type OgssTreeResponse = TreeNode[];
