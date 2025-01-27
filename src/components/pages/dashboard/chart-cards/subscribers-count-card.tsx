import { LineSvg } from "@/assets/icons/line-svg";

interface SubscribersCountCardProps {
  time: number;
  subCount: number;
  totalCount: number;
}

const SubscribersCountCard = ({
  data,
}: {
  data: SubscribersCountCardProps;
}) => {
  const percentage = (data.subCount / data.totalCount) * 100;
  return (
    <div className="subscriber-count-card">
      <div className="header">
        <h1>Enerjisiz Abone Sayisı</h1>
        <p>{data.time} dakika önce güncellendi</p>
      </div>
      <div className="progress-bar-container">
        <div className="progress-bar">
          <span style={{ width: `${percentage}%` }}>{percentage}%</span>
        </div>
        <div className="color-indicator"></div>
        <div className="icon-indicator">
          {Array.from({ length: 25 }).map((_, i) => (
            <LineSvg key={`icon-${i}`} />
          ))}
        </div>
        <div className="text-indicator">
          <p>İyi</p>
          <p>İyi değil</p>
          <p>Çok kötü</p>
        </div>
      </div>
      <div className="extra-info">
        <div>
          <p>Enerjisiz Abone Sayisı</p>
          <span>{data.subCount}K</span>
        </div>
        <div>
          <p>Toplam Abone Sayisı</p>
          <span>{data.totalCount}K</span>
        </div>
      </div>
    </div>
  );
};

export default SubscribersCountCard;
