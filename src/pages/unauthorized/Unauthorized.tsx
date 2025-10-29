import ErrorPageContent from "@/components/pages/error/content";
import ErrorPageImage from "@/components/pages/error/error-image";

const Unauthorized = () => {
  return (
    <div className="dv-error">
      <ErrorPageContent
        status={403}
        text="Üzgünüz, bu sayfaya erişim izniniz yok."
      />
      <ErrorPageImage />
    </div>
  );
};

export default Unauthorized;
