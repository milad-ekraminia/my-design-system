import { dashboardTabs, dashboardTabsOverall } from "@/helpers/data/dashboard";
import "./pages-header.scss";
import { useTabContext } from "@/providers/dashboard-tabs/tabs-context";
import { getClassNames } from "@/helpers/get-class-names";
import { Notification } from "@/components/ui/notification/notification";
import Tabs from "@/components/ui/tabs/tabs";
import SelectInput from "@/components/ui/input/select-input/select-input";
import { useState } from "react";

interface PagesHeaderProps {
  title: string;
  hasNotification?: boolean;
}
const PagesHeader = ({ title, hasNotification = true }: PagesHeaderProps) => {
  const context = useTabContext();
  const [selectedPeriod, setSelectedPeriod] = useState<number | undefined>(1);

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
          <div className="dashboard-header-container">
            <SelectInput
              selectedOption={selectedPeriod}
              setSelectedOption={setSelectedPeriod}
              options={dashboardTabsOverall}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default PagesHeader;
