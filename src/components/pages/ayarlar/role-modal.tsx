import { Checkbox } from "@/components/ui/check-box/check-box";
import { Input } from "@/components/ui/input/Input";
import { PermissionItem } from "./permission-item";

interface RoleModalProps {
  //api based type
  data?: any;
}
export const RoleModal = ({ data }: RoleModalProps) => {
  console.log(data);
  return (
    <div className="role-modal-wrapper">
      <span className="header">Rol Düzenle</span>
      <div className="body">
        <div className="input-section">
          <Input
            placeholder="Rol Adı girin"
            label="Rol Adı"
            onChange={() => {}}
          />
          <Input
            placeholder="Yetki Alanı girin"
            label="Yetki Alanı"
            onChange={() => {}}
          />
        </div>
        <div className="permission-section">
          <div className="section-header">
            <span className="">Yetkiler</span>
            <div className="checkbox-section">
              <Checkbox onChange={() => {}} checked={false} />
              <span className="">Tam Kontrol</span>
            </div>
          </div>
          <div className="permission-section-content">
            <PermissionItem />
            <PermissionItem />
          </div>
        </div>
      </div>
    </div>
  );
};
