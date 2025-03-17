import { dashboardTabs, dashboardTabsOverall } from "@/helpers/data/dashboard";
import "./pages-header.scss";
import { useTabContext } from "@/providers/dashboard-tabs/tabs-context";
import { getClassNames } from "@/helpers/get-class-names";
import { Notification } from "@/components/ui/notification/notification";
import Tabs from "@/components/ui/tabs/tabs";
import SelectInput from "@/components/ui/input/select-input/select-input";
import { DropdownWrapper } from "@/components/ui/dropdown/dropdown-wrapper/drop-down-wrapper";
import { RefreshSvg } from "@/assets/icons/refresh-svg";
import { useState } from "react";
import YearDateInput from "@/components/ui/input/date-input/year-date-input/year-date-input";

interface PagesHeaderProps {
  title: string;
  hasNotification?: boolean;
  hasRefresh?: boolean;
}
const PagesHeader = ({
  title,
  hasNotification = true,
  hasRefresh = false,
}: PagesHeaderProps) => {
  const context = useTabContext();
  const [selectedTab, setSelectedTab] = useState(dashboardTabsOverall[0].value);
  return (
    <div
      className={getClassNames("pages-header", [
        [context !== undefined, "small"],
      ])}
    >
      <h3 className="pages-header__title">{title}</h3>
      <div className="pages-header__actions">
        {hasRefresh && (
          <DropdownWrapper
            toggleBtn={<RefreshSvg stroke="#344054" />}
            closeButton={false}
            leftOffset={"-80px"}
            size="small"
          >
            <ul className="pages-header__actions-refresh-list">
              <li className="refresh-list-item">
                <span>15 saniye</span>
              </li>
              <li className="refresh-list-item">
                <span>30 saniye</span>
              </li>
              <li className="refresh-list-item">
                <span>1 dakika</span>
              </li>
            </ul>
          </DropdownWrapper>
        )}
        {hasNotification && <Notification />}
      </div>
      {context && (
        <div className="dashboard-header">
          <Tabs
            tabs={dashboardTabs}
            activeTab={context.activeTab}
            onTabClick={context.setActiveTab}
          />
          <div className="dashboard-header__select-container">
            {selectedTab == 3 ? <YearDateInput type="month" /> : null}
            {selectedTab == 4 ? <YearDateInput type="year" /> : null}

            <SelectInput
              selected={selectedTab}
              options={dashboardTabsOverall}
              setValue={setSelectedTab}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default PagesHeader;
