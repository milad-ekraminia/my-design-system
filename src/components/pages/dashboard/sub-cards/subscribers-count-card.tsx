import { LineSvg } from "@/assets/icons/line-svg";
import { Loader } from "@/components/ui/loader/loader";
import { calculatePortion } from "@/helpers/calculateChange";
import { useSubscriberWithoutEnergyCount } from "@/hooks/dashboard";

const SubscribersCountCard = () => {
  const { data, isLoading } = useSubscriberWithoutEnergyCount();

  const percentage = calculatePortion(
    Number(data?.affectedByTheOutageCount ?? 0),
    Number(data?.totalSubscriberCount ?? 0)
  );

  if (isLoading) {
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
            {(data?.affectedByTheOutageCount ?? 0) > 1000
              ? `${(data?.affectedByTheOutageCount ?? 0) / 1000}`
              : data?.affectedByTheOutageCount ?? 0}
          </span>
        </div>
        <div>
          <p>Toplam Abone Sayısı</p>
          <span>
            {data?.totalSubscriberCount ?? 0 > 1000
              ? `${(data?.totalSubscriberCount ?? 0) / 1000}`
              : data?.totalSubscriberCount ?? 0}
          </span>
        </div>
      </div>
    </div>
  );
};

export default SubscribersCountCard;
