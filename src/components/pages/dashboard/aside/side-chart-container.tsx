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
    <div className="chart-container">
      <div className="header">
        <div className="title">
          <h3>{title}</h3>
          <p>{desc}</p>
        </div>
        {options}
      </div>
      {children}
    </div>
  );
};

export default SideChartContainer;
