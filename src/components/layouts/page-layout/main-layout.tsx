import PagesHeader from "@/components/layouts/page-layout/pages-header/pages-header";
import Footer from "@/components/layouts/footer/footer";
import Sidebar from "@/components/layouts/sidebar/sidebar";
import "./main-layout.scss";

interface MainLayoutProps {
  children: React.ReactNode;
  title: string;
  hasNotification?: boolean;
}

const MainLayout = ({ children, title, hasNotification }: MainLayoutProps) => {
  return (
    <div className="layout-container">
      <Sidebar />
      <div className="layout-content">
        <main className="layout-main">
          <PagesHeader title={title} hasNotification={hasNotification} />
          {children}
        </main>
        <Footer />
      </div>
    </div>
  );
};

export default MainLayout;
