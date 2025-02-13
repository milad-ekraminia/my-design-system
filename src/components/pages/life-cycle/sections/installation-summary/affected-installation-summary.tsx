import Table from "@/components/ui/Table/table";
import { stepData } from "@/helpers/data/life-cycle";
import { DetailsWrapper } from "../details-wrapper";
const AffectedInstallationSummary = () => {
  const data = stepData[2];

  return (
    <DetailsWrapper title="Etkilenen Tesisatlar Özetleri">
      <Table
        data={data.data}
        columns={data?.columns ?? []}
        isLoading={false}
        renderLoading={() => <div>Loading...</div>}
        maxHeight="400px"
      />
    </DetailsWrapper>
  );
};

export default AffectedInstallationSummary;
