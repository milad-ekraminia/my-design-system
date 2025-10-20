import { TestTable } from "./test-table";
import { kesintiColumns, kesintiData } from "./test-data";


const TestPage = () => {
  return (
    <div>
      <h1>Complex Excel-like Table</h1>
      <TestTable data={kesintiData} columns={kesintiColumns as any} />
    </div>
  );
};

export default TestPage;
