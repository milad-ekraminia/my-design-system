import { DownloadSvg } from "@/assets/icons/download-svg";
import { Button } from "@/components/ui/button/button";
import { outageDetailDocumentDownloadList } from "@/helpers/data/outage";

const DownloadModal = () => {
  return (
    <div className="outage-download-modal">
      <div className="outage-download-modal__header">
        <span>Doküman Yükle</span>
      </div>
      <div className="outage-download-modal__body">
        <div className="outage-download-modal__body-upload">
          <Button
            variant="secondary"
            leftIcon={<DownloadSvg stroke="#344054" />}
          />
          <p className="outage-download-modal__body-upload-paragraph">
            <span>Yüklemek için tıklayın</span>
            <p>veya sürükleyip bırakın</p>
          </p>
          <span>SVG, PNG, JPG veya GIF (maks. 800x400px)</span>
        </div>
        <div className="outage-download-modal__body-download-list">
          {outageDetailDocumentDownloadList?.map((item) => (
            <div
              className="outage-download-modal__body-download-list-item"
              key={item?.id}
            >
              <div className="file-img">{item?.img}</div>
              <div className="detail">
                <div className="header">
                  <span className="title">{item?.title}</span>
                  <span className="icon">{item?.icon}</span>
                </div>
                <div className="size">{item?.size}</div>
                <div className="body">
                  <div className="progress-bar">
                    <div
                      className="progress-bar-active"
                      style={{ width: `${item?.complition}%` }}
                    ></div>
                  </div>
                  <span className="percentage">{item?.complition}%</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DownloadModal;
