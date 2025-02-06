import { AddPlusSvg } from "@/assets/icons/add-plus-svg";
import { ArrowLeftSvg } from "@/assets/icons/arrow-left-svg";
import { DownloadSvg } from "@/assets/icons/download-svg";
import { SearchSvg } from "@/assets/icons/search-svg";
import { TrashSvg } from "@/assets/icons/trash-svg";
import { Button } from "@/components/ui/button/button";
import { Input } from "@/components/ui/input/Input";
interface SettingsUsersHeaderProps {
  handlebackClick: (section: string) => void;
  setIsDeleteModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  setAddUserModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
}
const UsersTableHeader = ({
  handlebackClick,
  setIsDeleteModalOpen,
  setAddUserModalOpen,
}: SettingsUsersHeaderProps) => {
  return (
    <div className="table-wrapper__header">
      <div className="table-wrapper__header-title">
        <Button
          leftIcon={<ArrowLeftSvg />}
          variant="secondary"
          onClick={() => handlebackClick("")}
        ></Button>
        <span className="">Kullanıcı Ayarları</span>
      </div>
      <div className="table-wrapper__header-actions">
        <div className="table-wrapper__header-search">
          <Input leftIcon={<SearchSvg />} placeholder="Kullanıcı arama ..." />
        </div>
        <Button
          variant="primary"
          leftIcon={<AddPlusSvg />}
          onClick={() => {
            setAddUserModalOpen(true);
          }}
        >
          Kullanıcı Ekle
        </Button>
        <Button variant="secondary" leftIcon={<DownloadSvg stroke="#175CD3" />}>
          Dışa Aktar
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

export default UsersTableHeader;
