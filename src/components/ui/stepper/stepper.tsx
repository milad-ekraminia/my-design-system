import React from "react";
import "./stepper.scss";

interface StepperProps {
  steps: { icon: React.ReactNode; label: string }[];
  activeStep: number;
}

const Stepper: React.FC<StepperProps> = ({ steps, activeStep }) => {
  return (
    <div className="stepper-container">
      {steps.map((step, index) => (
        <div className="step" key={step.label}>
          <div className=""></div>
          <div className={`circle ${index <= activeStep ? "active" : ""}`}>
            <span className="icon">{step.icon}</span>
          </div>
          <span className="label">{step.label}</span>
        </div>
      ))}
    </div>
  );
};

export default Stepper;
