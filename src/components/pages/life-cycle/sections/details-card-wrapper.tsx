interface DetailsCardType {
  title: string;
  value: number | string;
}
interface DetailsCardWrapperProps {
  data: DetailsCardType[];
}

const DetailsCardWrapper = ({ data }: DetailsCardWrapperProps) => {
  return (
    <ul className="life-cycle-card">
      {data.map((item: DetailsCardType) => (
        <div className="item" key={item?.title}>
          <span className="title">{item?.title}</span>
          <span className="value">{item?.value}</span>
        </div>
      ))}
    </ul>
  );
};

export default DetailsCardWrapper;
