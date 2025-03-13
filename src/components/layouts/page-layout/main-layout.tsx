import PagesHeader from "@/components/layouts/page-layout/pages-header/pages-header";
import Footer from "@/components/layouts/footer/footer";
import Sidebar from "@/components/layouts/sidebar/sidebar";
import "./main-layout.scss";
import Drawer from "@/components/ui/drawer/drawer";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/store/app/store";
import { closeDrawer } from "@/store/app/drawer-slice";
import DetailsDrawerOutage from "@/components/pages/outage/table-header/operations/details-drawer";
import Details from "@/components/pages/notification/table-header/operations/details/details";
import { ToastProvider } from "@/providers/toast-provider";

interface MainLayoutProps {
  children: React.ReactNode;
  title: string;
  hasNotification?: boolean;
  hasRefresh?: boolean;
}

const MainLayout = ({
  children,
  title,
  hasNotification,
  hasRefresh = false,
}: MainLayoutProps) => {
  const dispatch = useDispatch();
  const {
    isOpen,
    title: drawerTitle,
    type,
  } = useSelector((state: RootState) => state.drawer);
  console.log("🚀 ~ isOpen:", isOpen);

  return (
    <ToastProvider>
      <div className="layout">
        <Sidebar />
        <div className="layout__content">
          <main className="layout__main">
            <PagesHeader
              title={title}
              hasNotification={hasNotification}
              hasRefresh={hasRefresh}
            />
            {children}
          </main>
          <Footer />
        </div>
      </div>
      <Drawer
        isOpen={isOpen}
        onClose={() => dispatch(closeDrawer())}
        title={drawerTitle}
        hasFooter={type !== "data"}
        size={"lg"}
        closeBtnText={type === "energy" ? "Kaydet" : undefined}
        submitBtnText={type === "energy" ? "Enerji Ver" : undefined}
      >
        {type == "outage" ? (
          <DetailsDrawerOutage onClose={() => {}} />
        ) : (
          <div className="outage-details-drawer">
            <Details />
          </div>
        )}
      </Drawer>
    </ToastProvider>
  );
};

export default MainLayout;
