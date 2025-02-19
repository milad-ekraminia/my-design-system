interface SideChartContainerProps {
  children: React.ReactNode;
  options?: React.ReactNode;
  title: string;
  desc: string;
}
const SideChartContainer = ({
  children,
  title,
  desc,
  options,
}: SideChartContainerProps) => {
  return (
    <div className="dashboard-aside__chart-box">
      <div className="header">
        <div className="title">
          <h3>{title}</h3>
          <p>{desc}</p>
        </div>
        <div className="options">
          {options}
        </div>
      </div>
      {children}
    </div>
  );
};

export default SideChartContainer;
