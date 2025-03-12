import { Input } from "@/components/ui/input/Input";
import { TextArea } from "@/components/ui/input/textarea/textarea";

const ProfileModal = () => {
  return (
    <div className="profile-modal">
      <Input label="Adı - Soyadı" disabled={true} value={"ceylan.kacmaz"} />
      <Input
        label="E-Mail"
        disabled={true}
        value={"Ceylan.kacmaz@dedas.com.tr "}
      />
      <Input label="Kullanıcı Adı" disabled={true} value={"ceylan.kacmaz"} />
      <Input label="Kullanıcı Rolü" disabled={true} value={"Operatör"} />
      <TextArea
        label="Birim"
        value={"Diyarbakır - Merkez, Batman - Merkez"}
        disabled={true}
      />
    </div>
  );
};

export default ProfileModal;
