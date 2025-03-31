import { useState, ReactNode } from "react";
import { TabContext } from "./tabs-context";

export const TabProvider = ({ children }: { children: ReactNode }) => {
  const [activeTab, setActiveTab] = useState<string>("overview");
  const [activePeriod, setActivePeriod] = useState<number>(1);
  return (
    <TabContext.Provider
      value={{ activeTab, setActiveTab, activePeriod, setActivePeriod }}
    >
      {children}
    </TabContext.Provider>
  );
};
