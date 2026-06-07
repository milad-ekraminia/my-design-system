import { dashboardTabs } from "@/helpers/data/dashboard";
import "./pages-header.scss";
import { useTabContext } from "@/providers/dashboard-tabs/tabs-context";
import { getClassNames } from "@/helpers/get-class-names";
import { Notification } from "@/components/ui/notification/notification";
import { Refresh } from "./refresh";
import { usePermissions } from "@/hooks/permissions/use-permissions";
import { useMemo, useEffect } from "react";

interface PagesHeaderProps {
  title: string;
  hasNotification?: boolean;
  hasRefresh?: boolean;
  pageKey: string;
}
const PagesHeader = ({
  title,
  hasNotification = true,
  hasRefresh = false,
  pageKey,
}: PagesHeaderProps) => {
  const context = useTabContext();
  const { hasPermission } = usePermissions();

  // Filter dashboard tabs based on permissions - only show tabs user has permission for
  const filteredDashboardTabs = useMemo(() => {
    return dashboardTabs.filter((tab) => {
      // If tab has no permission field, show it
      if (!tab.permission) return true;
      // Check if user has the required permission
      return hasPermission(tab.permission);
    });
  }, [hasPermission]);

  // Ensure activeTab is valid after filtering
  useEffect(() => {
    if (context && filteredDashboardTabs.length > 0) {
      const validTabValues = filteredDashboardTabs.map((tab) => tab.value);
      // If current activeTab is not in the filtered list, switch to first available tab
      if (!validTabValues.includes(context.activeTab)) {
        context.setActiveTab(filteredDashboardTabs[0].value);
      }
    }
  }, [filteredDashboardTabs, context]);
  return (
    <div
      className={getClassNames("pages-header", [
        [context !== undefined, "small"],
      ])}
    >
      <h3 className="pages-header__title">{title}</h3>
      <div className="pages-header__actions">
        {hasRefresh && <Refresh pageKey={pageKey} />}
        {hasNotification && <Notification />}
      </div>
    </div>
  );
};

export default PagesHeader;
