import Table from "@/components/ui/Table/table";
import { stepData } from "@/helpers/data/life-cycle";
import { StepperDataWrapper } from "../details-wrapper";
const AffectedInstallationSummary = () => {
  const data = stepData[2];

  return (
    <StepperDataWrapper title="Etkilenen Tesisatlar Özetleri">
      <Table
        data={data.data?.[0] ?? []}
        columns={data?.columns?.[0] ?? []}
        isLoading={false}
        renderLoading={() => <div>Loading...</div>}
        maxHeight="400px"
      />
    </StepperDataWrapper>
  );
};

export default AffectedInstallationSummary;
