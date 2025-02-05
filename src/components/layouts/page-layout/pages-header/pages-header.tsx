import { dashboardTabs, dashboardTabsOverall } from "@/helpers/data/dashboard";
import SelectInput from "../../../ui/select-input/select-input";
import Tabs from "../../../ui/tabs/tabs";
import { Notification } from "../../../ui/notification/notification";
import "./pages-header.scss";
import { useTabContext } from "@/providers/dashboard-tabs/tabs-context";
import { getClassNames } from "@/helpers/get-class-names";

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
      <h3 className="title">{title}</h3>
      {hasNotification && <Notification />}
      {context && (
        <div className="dashboard-header-tabs">
          <Tabs
            tabs={dashboardTabs}
            activeTab={context.activeTab}
            onTabClick={context.setActiveTab}
          />
          <div className="select-container">
            <SelectInput selected={1} options={dashboardTabsOverall} />
          </div>
        </div>
      )}
    </div>
  );
};

export default PagesHeader;
