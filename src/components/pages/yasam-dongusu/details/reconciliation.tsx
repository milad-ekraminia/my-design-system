import { detailsCardData } from "@/helpers/data/yasam-dongusu";
import DetailsCardWrapper from "../details-card-wrapper";
import { DetailsWrapper } from "../details-wrapper";

const Reconciliation = () => {
  console.log(detailsCardData.data.details);
  return (
    <DetailsWrapper title={detailsCardData.title}>
      <div className="details-card-wrapper">
        <DetailsCardWrapper data={detailsCardData.data.details} />
        <DetailsCardWrapper data={detailsCardData.data.dates} />
      </div>
    </DetailsWrapper>
  );
};

export default Reconciliation;
