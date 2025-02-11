import { AddPlusSvg } from "@/assets/icons/add-plus-svg";
import { ArrowLeftSvg } from "@/assets/icons/arrow-left-svg";
import { SearchSvg } from "@/assets/icons/search-svg";
import { TrashSvg } from "@/assets/icons/trash-svg";
import { Button } from "@/components/ui/button/button";
import { Input } from "@/components/ui/input/Input";
interface SettingsRolesTableProps {
  handlebackClick: (section: string) => void;
  handleEdit: () => void;
  setIsDeleteModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
}
const RolesTableHeader = ({
  handlebackClick,
  handleEdit,
  setIsDeleteModalOpen,
}: SettingsRolesTableProps) => {
  return (
    <div className="table-wrapper__header">
      <div className="table-wrapper__header-title">
        <Button
          leftIcon={<ArrowLeftSvg />}
          variant="secondary"
          onClick={() => handlebackClick("")}
        ></Button>
        <span className="">Roller listi</span>
      </div>
      <div className="table-wrapper__header-actions">
        <div className="table-wrapper__header-search">
          <Input leftIcon={<SearchSvg />} placeholder="Kullanıcı arama ..." />
        </div>
        <Button
          variant="primary"
          leftIcon={<AddPlusSvg />}
          onClick={() => {
            handleEdit();
          }}
        >
          Yeni rolle
        </Button>

        <Button
          variant="secondary"
          leftIcon={<TrashSvg />}
          // disabled
          onClick={() => {
            setIsDeleteModalOpen(true);
          }}
        >
          Sil
        </Button>
      </div>
    </div>
  );
};

export default RolesTableHeader;
