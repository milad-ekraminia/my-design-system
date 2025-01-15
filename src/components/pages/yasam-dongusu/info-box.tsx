import { useState } from "react";
import "./yasam-dongusu.scss";
import Stepper from "@/components/ui/stepper/stepper";
import { stepperSteps } from "@/helpers/data/stepper-steps";

interface InfoBoxProps {
  activeStep: number;
  setActiveStep: (index: number) => void;
  status: "inactive" | "active" | "completed";
}

const InfoBox = ({ activeStep, setActiveStep, status }: InfoBoxProps) => {
  return (
    <div className="yasam-dongusu-info-wrapper">
      <Stepper
        steps={stepperSteps}
        status={status}
        activeStep={activeStep}
        onClick={(index) => setActiveStep(index)}
      />
    </div>
  );
};

export default InfoBox;
