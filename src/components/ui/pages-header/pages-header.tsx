import "./pages-header.scss";
import { Notification } from "./notification/Notification";

const PagesHeader = ({ title }: { title: string }) => {
  return (
    <div className="pages-header">
      <h3 className="title">{title}</h3>
      <Notification />
    </div>
  );
};

export default PagesHeader;
