import ErrorPageContent from "@/components/pages/error/content";
import ErrorPageImage from "@/components/pages/error/error-image";

export const NotFound = () => {
  return (
    <div className="dv-error">
      <ErrorPageContent
        status={404}
        text="Üzgünüz, aradığınız sayfa mevcut değil veya taşınmış olabilir."
      />
      <ErrorPageImage />
    </div>
  );
};
