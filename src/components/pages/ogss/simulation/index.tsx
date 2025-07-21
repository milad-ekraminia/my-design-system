import { SimulationForm } from "./form";
import { SimulationTreeWrapper } from "./simulation-tree-wrapper";

export const Simulation = () => {
  return (
    <div className="simulation">
      <SimulationForm />
      <SimulationTreeWrapper />
    </div>
  );
};
