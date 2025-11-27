import { SettingsSmsManagmentCards } from "@/components/pages/settings/cards/settings-sms-management-cards";
import SettingsDataManagmentCards from "./cards/settings-data-management-cards";
import { usePermissions } from "@/hooks/permissions/use-permissions";
interface SettingsCardsProps {
  handleSectionClick: (section: string, title?: string) => void;
}
export const SettingsCards = ({ handleSectionClick }: SettingsCardsProps) => {
  const { hasPermission } = usePermissions();
  return (
    <div className="settings-cards-wrapper">
      {hasPermission("MessageModule.Board.GetMessageTemplate") && (
        <SettingsSmsManagmentCards handleSectionClick={handleSectionClick} />
      )}
      <SettingsDataManagmentCards handleSectionClick={handleSectionClick} />
    </div>
  );
};
