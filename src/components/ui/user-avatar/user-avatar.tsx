import { SignOutSvg } from "@/assets/icons/sign-out-svg";
import "./user-avatar.scss";
import { getClassNames } from "@/helpers/get-class-names";
interface UserAvatarProps {
  isExpanded: boolean;
  initials: any;
  tokenData: any;
}
const UserAvatar = ({
  isExpanded,
  initials = "",
  tokenData,
}: UserAvatarProps) => {
  const firstName = tokenData?.given_name ?? "";
  const lastName = tokenData?.family_name ?? "";
  return (
    <div className="user-profile">
      <div className="user-profile__avatar">{initials}</div>
      <div
        className={getClassNames("user-profile__details", [
          [isExpanded, "expanded"],
        ])}
      >
        <h4>
          {firstName} {lastName}
        </h4>
        <p>{tokenData?.email}</p>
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
