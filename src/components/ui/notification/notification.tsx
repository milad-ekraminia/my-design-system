import "./notification-items.scss";
import { BellSvg } from "@/assets/icons/bell-svg";
import { CloseSvg } from "@/assets/icons/close-svg";
import { NotifFailSvg } from "@/assets/icons/notif-fail-svg";
import { NotifSuccessSvg } from "@/assets/icons/notif-success-svg";
import { NotifWarningSvg } from "@/assets/icons/notif-warning-svg";
import { DisabledBellSvg } from "@/assets/icons/disabled-bell-svg";
import { useEffect, useState, useRef, useCallback } from "react";
import * as signalR from "@microsoft/signalr";

const BASE_URL = import.meta.env.VITE_BASE_URL;

interface NotificationData {
  id?: string;
  summary: string;
  details?: string;
  type: "success" | "warning" | "error";
}

export const Notification = () => {
  const [paused, setPaused] = useState(false);
  const [messages, setMessages] = useState<NotificationData[]>([]);
  const messagesRef = useRef<NotificationData[]>([]);
  const timeoutsRef = useRef<NodeJS.Timeout[]>([]);
  const connectionRef = useRef<signalR.HubConnection | null>(null);

  // Keep messagesRef in sync
  useEffect(() => {
    messagesRef.current = messages;
  }, [messages]);

  // Stable handler
  const handleMessage = useCallback((data: NotificationData) => {
    const msg = { ...data, id: data.id || crypto.randomUUID() };

    // Add message
    messagesRef.current = [...messagesRef.current, msg];
    setMessages([...messagesRef.current]);

    // Remove after 5s
    const timeout = setTimeout(() => {
      messagesRef.current = messagesRef.current.filter((m) => m.id !== msg.id);
      setMessages([...messagesRef.current]);
    }, 5000);

    timeoutsRef.current.push(timeout);
  }, []);

  // Initialize SignalR connection once
  useEffect(() => {
    const connect = new signalR.HubConnectionBuilder()
      .withUrl(`${BASE_URL}/api/controlcenter/RealtimeNotification`)
      .withAutomaticReconnect()
      .configureLogging(signalR.LogLevel.Information)
      .build();

    connectionRef.current = connect;

    connect
      .start()
      .then(() => console.log("SignalR connected"))
      .catch(console.error);

    return () => {
      connect.stop().catch(console.error);

      // Clear all pending timeouts
      timeoutsRef.current.forEach(clearTimeout);
      timeoutsRef.current = [];
    };
  }, []);

  // Subscribe/unsubscribe when paused changes
  useEffect(() => {
    const conn = connectionRef.current;
    if (!conn) return;

    if (!paused) {
      conn.on("ReceiveOutage", handleMessage);
    } else {
      conn.off("ReceiveOutage", handleMessage);
    }

    return () => {
      conn.off("ReceiveOutage", handleMessage);
    };
  }, [paused, handleMessage]);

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
          <div className="notification-container__card fade-out" key={msg?.id}>
            <div className="notification-container__card-content primary">
              {getIcon(msg?.type)}
              <p>{msg?.summary}</p>
            </div>
            {msg.details && (
              <div className="notification-container__card-content secondary">
                {msg?.details}
              </div>
            )}
            <button
              className="notification-card-delete"
              onClick={() => {
                messagesRef.current = messagesRef.current.filter(
                  (m) => m?.id !== msg?.id
                );
                setMessages([...messagesRef.current]);
              }}
            >
              <CloseSvg />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
