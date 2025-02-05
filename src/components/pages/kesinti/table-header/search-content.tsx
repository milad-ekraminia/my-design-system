import { DotsGridSvg } from "@/assets/icons/dots-grid-svg";
import { SearchSvg } from "@/assets/icons/search-svg";
import { Input } from "@/components/ui/input/Input";

const SearchContent = () => {
  return (
    <div className="disa-aktar">
      <div className="second-element"></div>
      <Input leftIcon={<SearchSvg />} placeholder="Arama" />
      <div className="disa-aktar__list">
        <div className="disa-aktar__list-item">
          <DotsGridSvg />
          <span>Tümünü Seç</span>
        </div>
        <div className="disa-aktar__list-item">
          <DotsGridSvg />
          <span>Tümünü Seç</span>
        </div>
        <div className="disa-aktar__list-item">
          <DotsGridSvg />
          <span>Tümünü Seç</span>
        </div>
        <div className="disa-aktar__list-item">
          <DotsGridSvg />
          <span>Tümünü Seç</span>
        </div>
        <div className="disa-aktar__list-item">
          <DotsGridSvg />
          <span>Tümünü Seç</span>
        </div>
        <div className="disa-aktar__list-item">
          <DotsGridSvg />
          <span>Tümünü Seç</span>
        </div>
      </div>
    </div>
  );
};

export default SearchContent;
