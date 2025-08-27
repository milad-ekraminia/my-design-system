import "./notification-items.scss";
import { BellSvg } from "@/assets/icons/bell-svg";
import { CloseSvg } from "@/assets/icons/close-svg";
import { NotifFailSvg } from "@/assets/icons/notif-fail-svg";
import { NotifSuccessSvg } from "@/assets/icons/notif-success-svg";
import { NotifWarningSvg } from "@/assets/icons/notif-warning-svg";
import { useEffect, useState } from "react";
import * as signalR from "@microsoft/signalr";

export const Notification = () => {
  const [showNotifs, setShowNotifs] = useState(false);
  const [notifications, setNotifications] = useState<
    { type: string; message: string; details?: string }[]
  >([]);
  console.log("🚀 ~ Notification ~ notifications:", notifications)
  useEffect(() => {
    const connection = new signalR.HubConnectionBuilder()
      .withUrl(
        "http://test.web.gateway.soms.dd-somsappqa/api/controlcenter/RealtimeNotification"
      )
      .withAutomaticReconnect()
      .configureLogging(signalR.LogLevel.Information)
      .build();

    connection.on("ReceiveOutage", (data: any) => {
      setNotifications((prev) => [
        ...prev,
        {
          type: data.type ?? "info",
          message: data.summary,
          details: data.details,
        },
      ]);
    });

    connection.start().catch((err) => console.error("SignalR error:", err));

    return () => {
      connection.stop();
    };
  }, []);
  const handleClick = () => {
    setShowNotifs(!showNotifs);
  };
  const getIcon = (type: string) => {
    switch (type) {
      case "success":
        return <NotifSuccessSvg width="40" height="40" />;
      case "warning":
        return <NotifWarningSvg width="40" height="40" />;
      case "error":
        return <NotifFailSvg width="40" height="40" />;
      default:
        return null;
    }
  };
  return (
    <>
      <div className="notification-container">
        <button
          className="notification-container__button"
          onClick={handleClick}
        >
          <BellSvg stroke="#344054" />
        </button>
        <div className="notification-container__list">
          {showNotifs &&
            notifications.map((item, index) => (
              <div className="notification-container__card" key={index}>
                <div className="notification-container__card-content primary">
                  {getIcon(item.type)}
                  <p>{item.message}</p>
                </div>

                {item.details && (
                  <div className="notification-container__card-content secondary">
                    {item.details}
                  </div>
                )}
                <button className="notification-card-delete">
                  <CloseSvg />
                </button>
              </div>
            ))}
        </div>
      </div>
      {showNotifs && (
        <button
          onClick={() => setShowNotifs(false)}
          className="select-input-outside-click"
        ></button>
      )}
    </>
  );
};
