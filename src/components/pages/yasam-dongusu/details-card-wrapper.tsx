interface DetailsCardType {
  title: string;
  value: number | string;
}
interface DetailsCardWrapperProps {
  data: DetailsCardType[];
}

const DetailsCardWrapper = ({ data }: DetailsCardWrapperProps) => {
  return (
    <ul className="details-card">
      {data.map((item: DetailsCardType) => {
        return (
          <li className={`details-card-cols`} key={item.title}>
            <span className="key">{item.title}</span>
            <span className="value">{item.value}</span>
          </li>
        );
      })}
    </ul>
  );
};

export default DetailsCardWrapper;
