import { FolderCheckMarkSvg } from "@/assets/icons/folder-check-mark-svg";
import { getClassNames } from "@/helpers/get-class-names";
import { ConditionTypes } from "@/helpers/outage-tooltip-handler";
interface CreateLevelProps {
  selectedRows?: number[];
  tooltipHandler: (
    condition: ConditionTypes,
    selectLength: number
  ) => string | undefined;
}
const CreateLevel = ({
  selectedRows = [],
  tooltipHandler,
}: CreateLevelProps) => {
  const optionsHandler = () => {
    console.log("first", tooltipHandler("one", selectedRows?.length),);
  };
  return (
    <button
      className={getClassNames("menu-item", [
        // [selectedRows?.length != 1, "disabled"],
        [true, "disabled"],
      ])}
      disabled={true}
      onClick={() => {
        optionsHandler();
      }}
    >
      <div className="menu-item__tooltip">
        {/* <span>{tooltipHandler("one", selectedRows?.length)} </span> */}
        <span>Bu operasyon ilerleyen versiyonlarda aktif olacaktır.</span>
      </div>
      <div className="menu-item-text">
        <div className="menu-item-text-title">
          <FolderCheckMarkSvg />
          <span>Kademe Oluştur</span>
        </div>
      </div>
    </button>
  );
};

export default CreateLevel;
