import Drawer from "@/components/ui/drawer/drawer";
import Details from "./details/details";
import { NotificationItemType } from "@/types/components/pages/notification";
interface DetailsDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  drawerValues: {
    title: string;
    type: string;
  };
  notificationId:number;
    rowData: NotificationItemType;
  
}
const DetailsDrawer = ({
  isOpen,
  onClose,
  drawerValues,
  notificationId,
  rowData,
}: DetailsDrawerProps) => {
  return (
    <Drawer
      isOpen={isOpen}
      onClose={onClose}
      title={drawerValues?.title}
      hasFooter={false}
      size={"lg"}
    >
      <div className="outage-details-drawer">
        <Details notificationId={notificationId} rowData={rowData} />
      </div>
    </Drawer>
  );
};

export default DetailsDrawer;
