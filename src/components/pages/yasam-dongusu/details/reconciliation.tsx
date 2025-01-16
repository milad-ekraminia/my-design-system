import DetailsCardWrapper from "../details-card-wrapper";
import { DetailsWrapper } from "../details-wrapper";
import { mutabakatData } from "@/helpers/data/yasam-dongusu";

const Reconciliation = () => {
  console.log(mutabakatData.data.details);
  return (
    <DetailsWrapper title={mutabakatData.title}>
      <div className="details-card-wrapper">
        <DetailsCardWrapper>
          {mutabakatData.data.details.map((item) => {
            return (
              <li className="details-card-rows" key={item.title}>
                <span className="key">{item.title}</span>
                <span className="value">{item.value}</span>
              </li>
            );
          })}
        </DetailsCardWrapper>
        <DetailsCardWrapper>
          {mutabakatData.data.dates.map((item) => {
            return (
              <li className="details-card-rows" key={item.title}>
                <span className="key">{item.title}</span>
                <span className="value">{item.value}</span>
              </li>
            );
          })}
        </DetailsCardWrapper>
      </div>
    </DetailsWrapper>
  );
};

export default Reconciliation;
