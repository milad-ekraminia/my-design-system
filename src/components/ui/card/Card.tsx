import "./card.scss";

const Card = () => {
  return (
    <div className="notification-card">
      <div className="content">
        <h4 className="title">Aktif Bildirim Sayısı</h4>
        <p className="count">360</p>
        <div className="info">
          <span className="percentage">
            <span className="arrow">▲</span> 5%
          </span>
          <span className="description">Dün Aynı Saatte 300</span>
        </div>
      </div>
      <div className="chart">
        {/* Replace this with your actual chart or SVG */}
        <svg
          width="50"
          height="50"
          viewBox="0 0 50 50"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M5 40C15 30 25 35 35 20C40 12 45 20 50 15"
            stroke="#22C55E"
            strokeWidth="2"
            fill="none"
          />
          <circle cx="40" cy="20" r="2.5" fill="#22C55E" />
        </svg>
      </div>
    </div>
  );
};

export default Card;
