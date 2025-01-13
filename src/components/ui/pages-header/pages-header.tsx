import { Notification } from "./notification/Notification";
import "./pages-header.scss";
const PagesHeader = ({ title }: { title: string }) => {
  return (
    <div className="pages-header">
      <h3 className="title">{title}</h3>
      <Notification />
    </div>
  );
};

export default PagesHeader;
