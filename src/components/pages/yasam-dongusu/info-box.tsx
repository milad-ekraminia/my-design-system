import "./yasam-dongusu.scss";
import Stepper from "@/components/ui/stepper/stepper";
import { stepperSteps } from "@/helpers/data/stepper-steps";

interface InfoBoxProps {
  activeStep: number;
  setActiveStep: (index: number) => void;
  kesintiNumber: number | null;
}

const InfoBox = ({ activeStep, setActiveStep, kesintiNumber }: InfoBoxProps) => {
  return (
    <div className="yasam-dongusu-info-wrapper">
      <Stepper
        steps={stepperSteps}
        kesintiNumber={kesintiNumber}
        activeStep={activeStep}
        onClick={(index) => setActiveStep(index)}
      />
    </div>
  );
};

export default InfoBox;
