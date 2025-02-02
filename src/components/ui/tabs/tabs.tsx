import { ReactNode } from "react";
import "./tabs.scss";

interface TabsType {
  title: string;
  value: string;
  id: number;
  icon?: ReactNode;
}

interface TabsProps {
  tabs?: TabsType[];
  activeTab: string;
  onTabClick: (tab: string) => void;
}
const Tabs = ({ activeTab, onTabClick, tabs }: TabsProps) => {
  return (
    <ul className="tabs-list">
      {tabs?.map((tab: TabsType) => (
        <li key={tab.title} className="tab-item">
          <button
            className={`tab-button ${
              activeTab === tab.value ? "active-tab" : ""
            }`}
            onClick={() => onTabClick(tab.value)}
          >
            {tab.icon ?? tab.title}
          </button>
        </li>
      ))}
    </ul>
  );
};

export default Tabs;
