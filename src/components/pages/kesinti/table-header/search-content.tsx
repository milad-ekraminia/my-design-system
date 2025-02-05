import { SearchSvg } from "@/assets/icons/search-svg";
import { Checkbox } from "@/components/ui/check-box/check-box";
import { Input } from "@/components/ui/input/Input";

const SearchContent = () => {
  return (
    <div className="disa-aktar">
      <div className="second-element"></div>
      <Input leftIcon={<SearchSvg />} placeholder="Arama" />
      <div className="disa-aktar__list">
        <div className="disa-aktar__list-item">
          <Checkbox checked={false} onChange={() => {}} />
          <span>Tümünü Seç</span>
        </div>
        <div className="disa-aktar__list-item">
          <Checkbox checked={false} onChange={() => {}} />
          <span>Tümünü Seç</span>
        </div>
        <div className="disa-aktar__list-item">
          <Checkbox checked={false} onChange={() => {}} />
          <span>Tümünü Seç</span>
        </div>
        <div className="disa-aktar__list-item">
          <Checkbox checked={false} onChange={() => {}} />
          <span>Tümünü Seç</span>
        </div>
        <div className="disa-aktar__list-item">
          <Checkbox checked={false} onChange={() => {}} />
          <span>Tümünü Seç</span>
        </div>
      </div>
    </div>
  );
};

export default SearchContent;
