import { ReactNode } from "react";
import "./tabs.scss";

interface TabsType {
  title: string;
  id: number;
  icon?: ReactNode;
  active: boolean;
}

interface TabsProps {
  tabs?: TabsType[];
  activeTab: string;
  onTabClick: (tab: string) => void;
}
const Tabs = ({ activeTab = "Test 2", onTabClick, tabs }: TabsProps) => {
  // TODO: CONSIDER REPLACING TABS WITH DUMMY DATA
  return (
    <ul className="tabs-list">
      {tabs?.map((tab: TabsType) => (
        <li key={tab.title} className="tab-item">
          <button
            className={`tab-button ${
              activeTab === tab.title ? "active-tab" : ""
            }`}
            onClick={() => onTabClick(tab.title)}
          >
            {tab.icon ?? tab.title}
          </button>
        </li>
      ))}
    </ul>
  );
};

export default Tabs;
