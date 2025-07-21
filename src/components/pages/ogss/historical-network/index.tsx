import { HistoricalNetworkForm } from "./form";
import { HistoricalNetworkTreeWrapper } from "./historical-network-tree-wrapper";

export const HistoricalNetwork = () => {
  return (
    <div className="historical-network">
      <HistoricalNetworkForm />
      <HistoricalNetworkTreeWrapper />
    </div>
  );
};
