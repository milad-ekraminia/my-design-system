import { SignOutSvg } from "@/assets/icons/sign-out-svg";
import "./user-avatar.scss";
import { getClassNames } from "@/helpers/get-class-names";
interface UserAvatarProps {
  isExpanded: boolean;
}
const UserAvatar = ({ isExpanded }: UserAvatarProps) => {
  return (
    <div className={getClassNames("user-profile", [[isExpanded, "expanded"]])}>
      <div className="user-profile__avatar"></div>
      <div
        className={getClassNames("user-profile__details", [
          [isExpanded, "expanded"],
        ])}
      >
        <h4>Olivia Rhye</h4>
        <p>olivia@untitledui.com</p>
      </div>
      <div
        className={getClassNames("user-profile__signout", [
          [isExpanded, "expanded"],
        ])}
      >
        <SignOutSvg />
      </div>
    </div>
  );
};

export default UserAvatar;
