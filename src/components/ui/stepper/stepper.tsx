import React from "react";
import "./stepper.scss";
import { getClassNames } from "@/helpers/get-class-names";

interface StepperProps {
  steps: { icon: React.ReactNode; label: string }[];
  activeStep?: number;
  status?: "active" | "completed" | "inactive";
}

const Stepper: React.FC<StepperProps> = ({
  steps,
  activeStep = -1,
  status = "completed",
}) => {
  return (
    <div
      className={getClassNames("stepper-container", [
        [status === "active", "active"],
        [status === "completed", "completed"],
        [status === "inactive", "inactive"],
      ])}
    >
      {steps.map((step, index) => (
        <div className="step" key={step.label}>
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
          <span className="label">{step.label}</span>
        </div>
      ))}
    </div>
  );
};

export default Stepper;
