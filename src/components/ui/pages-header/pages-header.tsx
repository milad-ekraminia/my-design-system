import { Notification } from "./notification/notification";
import "./pages-header.scss";

interface PagesHeaderProps {
  title: string;
  hasNotification?: boolean;
}
const PagesHeader = ({ title, hasNotification = true }: PagesHeaderProps) => {
  return (
    <div className="pages-header">
      <h3 className="title">{title}</h3>
      {hasNotification && <Notification />}
    </div>
  );
};

export default PagesHeader;
