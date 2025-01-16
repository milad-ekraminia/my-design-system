import { detailsCardData } from "@/helpers/data/yasam-dongusu";
import DetailsCardWrapper from "../details-card-wrapper";
import { DetailsWrapper } from "../details-wrapper";

const Reconciliation = () => {
  console.log(detailsCardData.data.details);
  return (
    <DetailsWrapper title={detailsCardData.title}>
      <div className="details-card-wrapper">
        <DetailsCardWrapper>
          {detailsCardData.data.details.map((item) => {
            return (
              <li className="details-card-rows" key={item.title}>
                <span className="key">{item.title}</span>
                <span className="value">{item.value}</span>
              </li>
            );
          })}
        </DetailsCardWrapper>
        <DetailsCardWrapper>
          {detailsCardData.data.dates.map((item) => {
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
