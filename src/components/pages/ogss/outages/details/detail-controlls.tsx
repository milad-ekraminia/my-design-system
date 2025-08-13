import { Loader } from "@/components/ui/loader/loader";
import Table from "@/components/ui/Table/table";
import { detailControllsColumn } from "@/helpers/data/outage-tree-detail";

export const DetailControlls = ({
  handleRowClick,
  NodeElementHandler,
}: {
  handleRowClick: any;
  NodeElementHandler: any;
}) => {

  const detailColumn = detailControllsColumn(
    handleRowClick,
    NodeElementHandler
  );
 
  
  return (
    <Table
      data={[]}
      columns={detailColumn}
      isLoading={false}
      renderLoading={() => <Loader />}
      maxHeight="600px"
    />
  );
};
