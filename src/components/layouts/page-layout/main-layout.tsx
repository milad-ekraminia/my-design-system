import PagesHeader from "@/components/layouts/page-layout/pages-header/pages-header";
import Footer from "@/components/layouts/footer/footer";
import Sidebar from "@/components/layouts/sidebar/sidebar";
import "./main-layout.scss";

import { ToastProvider } from "@/providers/toast-provider";



interface MainLayoutProps {
  children: React.ReactNode;
  title: string;
  hasNotification?: boolean;
  hasRefresh?: boolean;
  className?: string;
  pageKey?: string;
}

const MainLayout = ({
  children,
  title,
  hasNotification,
  hasRefresh = false,
  className,
  pageKey = "",
}: MainLayoutProps) => {

  return (
    <ToastProvider>
      <div className="layout">
        <Sidebar />
        <div className="layout__content">
          <main className={`layout__main ${className}`}>
            <PagesHeader
              title={title}
              hasNotification={hasNotification}
              hasRefresh={hasRefresh}
              pageKey={pageKey}
            />
            {children}
          </main>
          <Footer />
        </div>
      </div>
    </ToastProvider>
  );
};

export default MainLayout;
