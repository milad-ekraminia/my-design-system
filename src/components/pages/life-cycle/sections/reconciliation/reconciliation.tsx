import { detailsCardData } from "@/helpers/data/life-cycle";
import DetailsCardWrapper from "../details-card-wrapper";
import { StepperDataWrapper } from "../details-wrapper";

const Reconciliation = () => {
  return (
    <StepperDataWrapper title={detailsCardData.title}>
      <div className="life-cycle-card-wrapper">
        <DetailsCardWrapper data={detailsCardData.data.details} />
        <DetailsCardWrapper data={detailsCardData.data.dates} />
      </div>
    </StepperDataWrapper>
  );
};

export default Reconciliation;
