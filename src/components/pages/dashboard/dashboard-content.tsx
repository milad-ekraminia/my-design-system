import "./dashboard-content.scss";

import { TabComponentsTypes } from "@/types/components/pages/dashboard";
import OverviewContent from "./content/tab-based/overview-content";
import { useTabContext } from "@/providers/dashboard-tabs/tabs-context";
import OutagesContent from "./content/tab-based/outages-content";
import NotificationsContent from "./content/tab-based/notifications-content";
import { usePermissions } from "@/hooks/permissions/use-permissions";
import { dashboardTabs } from "@/helpers/data/dashboard";
import { useMemo } from "react";

const DashboardContent = () => {
  const { activeTab } = useTabContext() ?? { activeTab: "overview" };
  const { hasPermission } = usePermissions();

  // Check if user has permission for the active tab
  const hasActiveTabPermission = useMemo(() => {
    const activeTabData = dashboardTabs.find((tab) => tab.value === activeTab);
    if (!activeTabData?.permission) return true;
    return hasPermission(activeTabData.permission);
  }, [activeTab, hasPermission]);

  const validTab = activeTab as keyof TabComponentsTypes;

  const tabComponents: TabComponentsTypes = {
    overview: <OverviewContent />,
    outages: <OutagesContent />,
    notifications: <NotificationsContent />,
  };

  // Don't render content if user doesn't have permission
  if (!hasActiveTabPermission) {
    return (
      <div className="dashboard-content">
        You don't have permission to view this tab.
      </div>
    );
  }

  return <div className="dashboard-content">{tabComponents[validTab]}</div>;
};

export default DashboardContent;
