import { dashboardTabs, dashboardTabsOverall } from "@/helpers/data/dashboard";
import "./pages-header.scss";
import { useTabContext } from "@/providers/dashboard-tabs/tabs-context";
import { getClassNames } from "@/helpers/get-class-names";
import { Notification } from "@/components/ui/notification/notification";
import Tabs from "@/components/ui/tabs/tabs";
import SelectInput from "@/components/ui/input/select-input/select-input";

interface PagesHeaderProps {
  title: string;
  hasNotification?: boolean;
}
const PagesHeader = ({ title, hasNotification = true }: PagesHeaderProps) => {
  const context = useTabContext();

  return (
    <div
      className={getClassNames("pages-header", [
        [context !== undefined, "small"],
      ])}
    >
      <h3 className="pages-header__title">{title}</h3>
      {hasNotification && <Notification />}
      {context && (
        <div className="dashboard-header">
          <Tabs
            tabs={dashboardTabs}
            activeTab={context.activeTab}
            onTabClick={context.setActiveTab}
          />
          <div className="dashboard-header__select-container">
            <SelectInput selected={1} options={dashboardTabsOverall} />
          </div>
        </div>
      )}
    </div>
  );
};

export default PagesHeader;
