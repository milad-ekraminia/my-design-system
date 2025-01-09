import { BellIcon } from "@/assets/icons/bell-svg";
import "./pages-header.scss";

const PagesHeader = ({ title }: { title: string }) => {
  return (
    <div className="pages-header">
      <h3 className="title">{title}</h3>
      <button className="notification-button">
        <BellIcon />
      </button>
    </div>
  );
};

export default PagesHeader;
