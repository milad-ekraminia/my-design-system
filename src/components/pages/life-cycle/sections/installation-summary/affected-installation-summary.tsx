import Table from "@/components/ui/Table/table";
import { stepData } from "@/helpers/data/life-cycle";
import { StepperDataWrapper } from "../details-wrapper";
const AffectedInstallationSummary = () => {
  const data = stepData[2];

  return (
    <StepperDataWrapper title="Etkilenen Tesisatlar Özetleri">
      <Table
        data={data.data}
        columns={data?.columns ?? []}
        rowBgColor="bg-light"
        headerBgColor="bg-dark"
        headerTextColor="text-white"
        hideHeader={false}
        openmasterdetail={false}
        isLoading={false}
        renderLoading={() => <div>Loading...</div>}
        maxHeight="400px"
      />
    </StepperDataWrapper>
  );
};

export default AffectedInstallationSummary;
