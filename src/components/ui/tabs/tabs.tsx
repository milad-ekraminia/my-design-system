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
  onTabClick: (tab: string | number) => void;
}

const testTabs: TabsType[] = [
  {
    title: "Test 1",
    id: 1,
    icon: <div>Icon</div>,
    active: false,
  },
  {
    title: "Test 1",
    id: 1,
    icon: <div>Icon</div>,
    active: false,
  },
];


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
