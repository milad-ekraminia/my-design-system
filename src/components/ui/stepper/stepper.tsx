import React from "react";
import "./stepper.scss";
import { getClassNames } from "@/helpers/get-class-names";

interface StepperProps {
  steps: { icon: React.ReactNode; label: string }[];
  activeStep?: number;
  kesintiNumber: number | null;
  onClick: (index: number) => void;
}

const Stepper: React.FC<StepperProps> = ({
  steps,
  activeStep = -1,
  kesintiNumber,
  onClick,
}) => {
  return (
    <div
      className={getClassNames("stepper-container", [
        [kesintiNumber === null, "active"],
        [kesintiNumber !== null, "completed"],
      ])}
    >
      {steps.map((step, index) => (
        <button
          className="step"
          key={step.label}
          onClick={() => onClick(index)}
        >
          <div className=""></div>
          <div
            className={`circle ${index <= activeStep ? "active" : ""} ${
              index == activeStep ? "active-tab" : ""
            }`}
          >
            <div className="circle-content">
              <span className="icon">{step.icon}</span>
            </div>
            <div
              className={`circle-border ${index <= activeStep ? "active" : ""}`}
            ></div>
          </div>
          <span
            className={`label ${index == activeStep ? "label-active" : ""}`}
          >
            {step.label}
          </span>
        </button>
      ))}
    </div>
  );
};

export default Stepper;
