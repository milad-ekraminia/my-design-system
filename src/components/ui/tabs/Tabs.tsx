import "./tabs.scss";

interface TabsType {
  title: string;
}

interface TabsProps {
  tabs?: string[];
  activeTab: string;
  onTabClick: (tab: string) => void;
}

const testTabs: TabsType[] = [
  {
    title: "Test 1",
  },
  {
    title: "Test 2",
  },
];

const Tabs = ({ activeTab = "Test 2", onTabClick, tabs }: TabsProps) => {
  // TODO: CONSIDER REPLACING TABS WITH DUMMY DATA
  return (
    <ul className="tabs-list">
      {testTabs?.map((tab: TabsType) => (
        <li key={tab.title} className="tab-item">
          <button
            className={`tab-button ${
              activeTab === tab.title ? "active-tab" : ""
            }`}
            onClick={() => onTabClick(tab.title)}
          >
            {tab.title}
          </button>
        </li>
      ))}
    </ul>
  );
};

export default Tabs;
