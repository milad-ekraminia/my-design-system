import { LineSvg } from "@/assets/icons/line-svg";
import { Loader } from "@/components/ui/loader/loader";
import { calculatePortion } from "@/helpers/calculateChange";
import { useSubscriberWithoutEnergyCount } from "@/hooks/dashboard";

const SubscribersCountCard = () => {
  const response = useSubscriberWithoutEnergyCount();

  const percentage = calculatePortion(
    Number(response?.data?.affectedByTheOutageCount ?? 0),
    Number(response?.data?.totalSubscriberCount ?? 0)
  );

  if (response?.isLoading) {
    return <Loader />;
  }

  return (
    <div className="subscriber-count-card">
      <div className="header">
        <h1>Enerjisiz Abone Sayısı</h1>
      </div>
      <div className="progress-bar-container">
        <div className="progress-bar">
          <span
            style={{
              width: `${
                Number(percentage.toFixed(1)) > 100
                  ? 100
                  : percentage.toFixed(1)
              }%`,
            }}
          >
            {percentage.toFixed(1)}%
          </span>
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
          <p>Enerjisiz Abone Sayısı</p>
          <span>
            {response?.data?.affectedByTheOutageCount > 1000
              ? `${(response?.data?.affectedByTheOutageCount ?? 0) / 1000}`
              : response?.data?.affectedByTheOutageCount}
          </span>
        </div>
        <div>
          <p>Toplam Abone Sayısı</p>
          <span>
            {response?.data?.totalSubscriberCount > 1000
              ? `${(response?.data?.totalSubscriberCount ?? 0) / 1000}`
              : response?.data?.totalSubscriberCount}
          </span>
        </div>
      </div>
    </div>
  );
};

export default SubscribersCountCard;
