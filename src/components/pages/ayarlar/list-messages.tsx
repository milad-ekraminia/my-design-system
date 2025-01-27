import { Button } from "@/components/ui/button/button";
import Tabs from "@/components/ui/tabs/tabs";
import { ayarlarMessagesList, ayarlarSmsTabs } from "@/helpers/data/ayarlar";
import { useState } from "react";

export const ListMessages = () => {
  const [activeTab, setActiveTab] = useState<string>("1");

  return (
    <div className="list-messages-wrapper">
      <div className="header">
        <div className="info">
          <h3 className="title">Planlı SMS Ayarları</h3>
          <span className="description">Şablonları</span>
        </div>
        <div className="actions">
          <Button variant="secondary">Sil</Button>
          <Button variant="primary">Yeni Şablon</Button>
        </div>
      </div>
      <div className="tabs-wrapper">
        <Tabs
          activeTab={activeTab}
          tabs={ayarlarSmsTabs}
          onTabClick={setActiveTab}
        />
      </div>
      <div className="list-messages">
        <h3 className="title">Hazır Şablonlar</h3>
        {ayarlarMessagesList.map((item) => (
          <div className="message-item" key={item.id}>
            <p className="message-text">{item.text}</p>
          </div>
        ))}
        {ayarlarMessagesList.map((item) => (
          <div className="message-item" key={item.id}>
            <p className="message-text">{item.text}</p>
          </div>
        ))}
        {ayarlarMessagesList.map((item) => (
          <div className="message-item" key={item.id}>
            <p className="message-text">{item.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
