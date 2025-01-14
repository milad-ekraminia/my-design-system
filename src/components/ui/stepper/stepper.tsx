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
            <div className="circle-content">
              <span className="icon">{step.icon}</span>
            </div>
            <div
              className={`circle-border ${index <= activeStep ? "active" : ""}`}
            ></div>
          </div>
          <span className="label">{step.label}</span>
        </div>
      ))}
    </div>
  );
};

export default Stepper;
