import ErrorPageContent from "@/components/pages/error/content";
import ErrorPageImage from "@/components/pages/error/error-image";

const ServerError = () => {
  return (
    <div className="dv-error">
      <ErrorPageContent
        status={500}
        text="Şu anda bir hata oluştu. Lütfen daha sonra tekrar deneyin."
      />
      <ErrorPageImage />
    </div>
  );
};

export default ServerError;
