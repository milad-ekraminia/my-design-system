import "./notification-items.scss";
import { BellSvg } from "@/assets/icons/bell-svg";
import { CloseSvg } from "@/assets/icons/close-svg";
import { NotifFailSvg } from "@/assets/icons/notif-fail-svg";
import { NotifSuccessSvg } from "@/assets/icons/notif-success-svg";
import { NotifWarningSvg } from "@/assets/icons/notif-warning-svg";
import { useEffect, useState, useRef } from "react";
import * as signalR from "@microsoft/signalr";
import { DisabledBellSvg } from "@/assets/icons/disabled-bell-svg";

export const Notification = () => {
  const [paused, setPaused] = useState(false);
  console.log("🚀 ~ Notification ~ setPaused:", paused);
  const [messages, setMessages] = useState<
    { id: string; summary: string; details: string; type: string }[]
  >([]);
  const connectionRef = useRef<signalR.HubConnection | null>(null);

  useEffect(() => {
    const connect = new signalR.HubConnectionBuilder()
      .withUrl(
        "http://test.web.gateway.soms.dd-somsappqa/api/controlcenter/RealtimeNotification"
      )
      .withAutomaticReconnect()
      .configureLogging(signalR.LogLevel.Information)
      .build();

    connectionRef.current = connect;

    const handleMessage = (data: any) => {
      if (paused) return; // skip if paused

      const msg = { id: data.id || Date.now().toString(), ...data };
      setMessages((prev) => [...prev, msg]);

      // Remove after 2 seconds
      setTimeout(() => {
        setMessages((prev) => prev.filter((m) => m.id !== msg.id));
      }, 5000);
    };

    connect.on("ReceiveOutage", handleMessage);

    connect
      .start()
      .then(() => console.log("SignalR connected"))
      .catch((err) => console.error("Connection error:", err));

    return () => {
      connect.off("ReceiveOutage", handleMessage);
      connect.stop();
    };
  }, [paused]);

  const getIcon = (type: string) => {
    switch (type) {
      case "success":
        return <NotifSuccessSvg width="40" height="40" />;
      case "warning":
        return <NotifWarningSvg width="40" height="40" />;
      case "error":
        return <NotifFailSvg width="40" height="40" />;
      default:
        return <NotifSuccessSvg width="40" height="40" />;
    }
  };

  return (
    <div className="notification-container">
      <button
        className="notification-container__button"
        onClick={() => setPaused((prev) => !prev)}
        title={paused ? "Resume feed" : "Pause feed"}
      >
        {paused ? (
          <DisabledBellSvg stroke="#F04438" />
        ) : (
          <BellSvg stroke="#344054" />
        )}
      </button>

      <div className="notification-container__list">
        {messages.map((msg) => (
          <div className="notification-container__card fade-out" key={msg.id}>
            <div className="notification-container__card-content primary">
              {getIcon(msg.type)}
              <p>{msg.summary}</p>
            </div>
            {msg.details && (
              <div className="notification-container__card-content secondary">
                {msg.details}
              </div>
            )}
            <button
              className="notification-card-delete"
              onClick={() =>
                setMessages((prev) => prev.filter((m) => m.id !== msg.id))
              }
            >
              <CloseSvg />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
