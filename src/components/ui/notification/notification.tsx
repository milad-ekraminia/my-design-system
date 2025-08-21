import "./notification-items.scss";
import { BellSvg } from "@/assets/icons/bell-svg";
import { CloseSvg } from "@/assets/icons/close-svg";
import { NotifFailSvg } from "@/assets/icons/notif-fail-svg";
import { NotifSuccessSvg } from "@/assets/icons/notif-success-svg";
import { NotifWarningSvg } from "@/assets/icons/notif-warning-svg";
import { useState } from "react";
const notifications = [
  {
    type: "success",
    message: "156 numaralı kesinti sahadan enerjilendirildi.",
  },
  { type: "error", message: "145 ve 146 numaralı kesintiler birleştirildi." },

  {
    type: "warning",
    message: "567 numaralı  bölümü kademeli enerjilendirildi.",
  },
];
export const Notification = () => {
  const [showNotifs, setShowNotifs] = useState(false);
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

                <div className="notification-container__card-content secondary">
                  secondary message detail Lorem ipsum dolor sit, amet
                  consectetur adipisicing elit...
                </div>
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
