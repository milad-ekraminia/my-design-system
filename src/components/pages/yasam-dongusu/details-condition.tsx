import BildirimDetails from "./sections/bildirim-details/bildirim-details";
import AffectedInstallationSummary from "./sections/installation-summary/affected-installation-summary";
import KesintiDetails from "./sections/kesinti-details/kesinti-details";

import Reconciliation from "./sections/reconciliation/reconciliation";
import ReportsEffects from "./sections/reports-eeffects/reports-effects";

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
