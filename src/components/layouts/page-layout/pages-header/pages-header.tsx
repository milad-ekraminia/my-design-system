import { dashboardTabs, dashboardTabsOverall } from "@/helpers/data/dashboard";
import "./pages-header.scss";
import { useTabContext } from "@/providers/dashboard-tabs/tabs-context";
import { getClassNames } from "@/helpers/get-class-names";
import { Notification } from "@/components/ui/notification/notification";
import Tabs from "@/components/ui/tabs/tabs";
import SelectInput from "@/components/ui/input/select-input/select-input";
import { DropdownWrapper } from "@/components/ui/dropdown/dropdown-wrapper/drop-down-wrapper";
import { RefreshSvg } from "@/assets/icons/refresh-svg";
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
            toggleBtn={
              <button
                style={{ backgroundColor: "unset" }}
                className="pages-header__actions-refresher"
              >
                <RefreshSvg stroke="#344054" />
                <span className="refresh-time">
                  <span className="title">Otomatik Yenileme:</span>{" "}
                  <span className="value">15sn</span>
                </span>
              </button>
            }
            closeButton={false}
            leftOffset={"-220px"}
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
              <li className="refresh-list-item refresh-list-item-disable">
                <span>Otomatik yenilemeyi durdur</span>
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
            {context?.activeTab == "overview" ? (
              <>
                {" "}
                {context?.activePeriod == 2 ? (
                  <YearDateInput type="month" />
                ) : null}
                {context?.activePeriod == 3 ? (
                  <YearDateInput type="year" />
                ) : null}
                <SelectInput
                  selected={
                    context?.activePeriod || dashboardTabsOverall[0].value
                  }
                  options={dashboardTabsOverall}
                  setValue={context?.setActivePeriod}
                />
              </>
            ) : (
              <span className="dashboard-header__select-container-moment">
                Anlık
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default PagesHeader;
