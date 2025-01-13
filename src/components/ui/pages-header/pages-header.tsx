import "./pages-header.scss";
import { Notification } from "@/components/ui/pages-header/notification/notification";
const PagesHeader = ({ title }: { title: string }) => {
  return (
    <div className="pages-header">
      <h3 className="title">{title}</h3>
      <Notification />
    </div>
  );
};

export default PagesHeader;
