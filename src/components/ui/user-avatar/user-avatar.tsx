import { SignOutSvg } from "@/assets/icons/sign-out-svg";
import "./user-avatar.scss";
import { getClassNames } from "@/helpers/get-class-names";
interface UserAvatarProps {
  isExpanded: boolean;
}
const UserAvatar = ({ isExpanded }: UserAvatarProps) => {
  return (
    <div className="user-profile">
      <div className="user-profile__avatar"></div>
      <div
        className={getClassNames("user-profile__details", [
          [isExpanded, "expanded"],
        ])}
      >
        <h4>Serdar Yel</h4>
        <p>serdar.yel@dedas...</p>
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
