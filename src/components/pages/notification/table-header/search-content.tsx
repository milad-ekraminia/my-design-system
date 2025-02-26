import { DotsGridSvg } from "@/assets/icons/dots-grid-svg";
import { SearchSvg } from "@/assets/icons/search-svg";
import { Input } from "@/components/ui/input/Input";
import { notificationColumns } from "@/helpers/data/notification";
import { Checkbox } from "@/components/ui/input/check-box/check-box";
interface SearchContentProps {
  setSelectedColumnKeys: React.Dispatch<React.SetStateAction<string[]>>;
  selectedColumnKeys: string[];
}
const SearchContent = ({
  setSelectedColumnKeys,
  selectedColumnKeys,
}: SearchContentProps) => {
  // // Store selected column keys (initially all are selected)
  // const [selectedColumnKeys, setSelectedColumnKeys] = useState<string[]>(
  //   outageColumns.map((col) => col.accessorKey)
  // );

  // Toggle selection of a column (or all columns)
  const toggleColumn = (accessorKey: string, isAll = false) => {
    if (isAll) {
      if (selectedColumnKeys.length === notificationColumns.length) {
        // If all are selected, deselect all
        setSelectedColumnKeys([]);
      } else {
        // Otherwise, select all columns
        setSelectedColumnKeys(
          notificationColumns.map((col) => col.accessorKey)
        );
      }
    } else {
      if (selectedColumnKeys.includes(accessorKey)) {
        setSelectedColumnKeys(
          selectedColumnKeys.filter((key) => key !== accessorKey)
        );
      } else {
        setSelectedColumnKeys([...selectedColumnKeys, accessorKey]);
      }
    }
  };

  // Determine overall status for the "Select All" checkbox
  const checkStatus = () => {
    const total = notificationColumns.length;
    const activeCount = selectedColumnKeys.length;

    if (activeCount === total) return "active";
    if (activeCount === 0) return "deactive";
    return "semi";
  };
  return (
    <div className="export">
      <div className="second-element"></div>
      <Input leftIcon={<SearchSvg />} placeholder="Arama" />
      <div className="export__list">
        {/* Select All Checkbox */}
        <div className="export__list-item">
          <Checkbox
            onChange={() => toggleColumn("all", true)}
            checked={checkStatus() == "active" || checkStatus() == "semi"}
            status={checkStatus()}
          />
          <span>Tümünü Seç</span>
        </div>

        {/* Individual Checkboxes */}
        {notificationColumns.map((item) => (
          <div className="export__list-item" key={item.accessorKey}>
            <DotsGridSvg />
            <Checkbox
              onChange={() => {
                toggleColumn(item.accessorKey);
              }}
              checked={selectedColumnKeys.includes(item.accessorKey)}
            />
            <span>{item.header}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SearchContent;
