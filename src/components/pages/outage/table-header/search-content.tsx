import { DotsGridSvg } from "@/assets/icons/dots-grid-svg";
import { SearchSvg } from "@/assets/icons/search-svg";
import { Input } from "@/components/ui/input/Input";

const SearchContent = () => {
  return (
    <div className="export">
      <div className="second-element"></div>
      <Input leftIcon={<SearchSvg />} placeholder="Arama" />
      <div className="export__list">
        <div className="export__list-item">
          <DotsGridSvg />
          <span>Tümünü Seç</span>
        </div>
        <div className="export__list-item">
          <DotsGridSvg />
          <span>Tümünü Seç</span>
        </div>
        <div className="export__list-item">
          <DotsGridSvg />
          <span>Tümünü Seç</span>
        </div>
        <div className="export__list-item">
          <DotsGridSvg />
          <span>Tümünü Seç</span>
        </div>
        <div className="export__list-item">
          <DotsGridSvg />
          <span>Tümünü Seç</span>
        </div>
        <div className="export__list-item">
          <DotsGridSvg />
          <span>Tümünü Seç</span>
        </div>
      </div>
    </div>
  );
};

export default SearchContent;
