import { memo } from "react";
import CustomErrorButtons from "./error-group-buttons/error-group-buttons";

const MwmoErrorPageContent = ({
  status,
  text,
}: {
  status: number;
  text: string;
}) => {
  return (
    <div className="dv-error__content-section">
      <div className="dv-error__content-section__content">
        <div className="dv-error__content-section__content__inner">
          <div className="dv-error__content-section__content__inner-background"></div>
          <div className="text-box">
            <h1>{status ?? 404} hatasi</h1>
            <h3 className="desc">{text}</h3>
          </div>
          <CustomErrorButtons
            isPending={false}
            confirmButtonText={"Dashboard'a geri dön"}
          />
        </div>
      </div>
    </div>
  );
};

const ErrorPageContent = memo(MwmoErrorPageContent);

export default ErrorPageContent;
