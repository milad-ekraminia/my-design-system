import AffectedInstallationSummary from "./details/affected-installation-summary";
import BildirimDetails from "./details/bildirim-details";
import KesintiDetails from "./details/kesinti-details";
import Reconciliation from "./details/reconciliation";
import ReportsEffects from "./details/reports-effects";

export const renderDetails = (activeStep: number) => {
  switch (activeStep) {
    case 0:
      return <BildirimDetails />;
    case 1:
      return <KesintiDetails />;
    case 2:
      return <AffectedInstallationSummary />;
    case 3:
      return <ReportsEffects />;
    case 4:
      return <Reconciliation />;
    default:
      return null;
  }
};
