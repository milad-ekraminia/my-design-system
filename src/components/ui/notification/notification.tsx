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
  const [connection, setConnection] = useState<signalR.HubConnection | null>(
    null
  );
  const [message, setMessage] = useState<
    { id: string; summary: string; details: string; type: string }[]
  >([]);

  useEffect(() => {
    const connect = new signalR.HubConnectionBuilder()
      .withUrl(
        "http://test.web.gateway.soms.dd-somsappqa/api/controlcenter/RealtimeNotification"
      )
      .withAutomaticReconnect()
      .configureLogging(signalR.LogLevel.Information)
      .build();

    connect.on("ReceiveOutage", (data: any) => {
      setMessage((prev) => [
        { id: data.id || Date.now().toString(), ...data },
        ...prev,
      ]);
    });

    connect
      .start()
      .then(() => {
        console.log("SignalR bağlantısı kuruldu");
        setConnection(connect);
      })
      .catch((err) => console.error("Bağlantı hatası:", err));

    return () => {
      connect.stop();
    };
  }, []);
  const handleClick = () => {
    if (message?.length) setShowNotifs(!showNotifs);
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
        return <NotifSuccessSvg width="40" height="40" />;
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
            message?.length > 0 &&
            message.map((msg) => (
              <div className="notification-container__card" key={msg.id}>
                <div className="notification-container__card-content primary">
                  {getIcon(msg.type)}
                  <p>{msg.summary}</p>
                </div>
                {msg.details && (
                  <div className="notification-container__card-content secondary">
                    {msg.details}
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
          style={{ cursor: "default" }}
        ></button>
      )}
    </>
  );
};
