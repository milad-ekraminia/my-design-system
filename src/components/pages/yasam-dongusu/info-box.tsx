import "./yasam-dongusu.scss";
import Stepper from "@/components/ui/stepper/stepper";
import { stepperSteps } from "@/helpers/data/stepper-steps";
import { renderDetails } from "./details-condition";

interface InfoBoxProps {
  activeStep: number;
  setActiveStep: (index: number) => void;
  kesintiNumber: number | null;
}

// const renderDetails =

const InfoBox = ({
  activeStep,
  setActiveStep,
  kesintiNumber,
}: InfoBoxProps) => {
  return (
    <div className="yasam-dongusu-info-wrapper">
      <Stepper
        steps={stepperSteps}
        kesintiNumber={kesintiNumber}
        activeStep={activeStep}
        onClick={(index) => setActiveStep(index)}
      />
      {renderDetails(activeStep)}
    </div>
  );
};

export default InfoBox;
