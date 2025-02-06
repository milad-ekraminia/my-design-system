import Table from "@/components/ui/Table/table";
import { stepData } from "@/helpers/data/yasam-dongusu";
import { DetailsWrapper } from "../details-wrapper";
const AffectedInstallationSummary = () => {
  const data = stepData[2];

  return (
    <DetailsWrapper title="Etkilenen Tesisatlar Özetleri">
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
    </DetailsWrapper>
  );
};

export default AffectedInstallationSummary;
