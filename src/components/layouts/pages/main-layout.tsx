import PagesHeader from "@/components/ui/pages-header/pages-header";
import Footer from "@/components/layouts/footer/footer";
import Sidebar from "@/components/layouts/sidebar/sidebar";
import "./main-layout.scss";

interface MainLayoutProps {
  children: React.ReactNode;
  title: string;
}

const MainLayout = ({ children, title }: MainLayoutProps) => {
  return (
    <div className="home-container">
      <Sidebar />
      <div className="content-container">
        <main className="main-container">
          <PagesHeader title={title} />
          {children}
        </main>
        <Footer />
      </div>
    </div>
  );
};

export default MainLayout;
