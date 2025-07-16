import CircledArrowTopSvg from "@/assets/icons/circled-arrow-top-svg";
import { EyeSvg } from "@/assets/icons/eye-svg";
import FullScreenSvg from "@/assets/icons/full-screen-svg";
import RotateSvg from "@/assets/icons/rotate-svg";
import { WardInfoSvg } from "@/assets/icons/warn-info-svg";
import { Button } from "@/components/ui/button/button";

export const ActionRows = () => {
  return (
    <div className="action-rows">
      <Button
        type="button"
        variant="secondary"
        leftIcon={<WardInfoSvg stroke="#344054" />}
      >
        Bilgiler
      </Button>
      <Button
        type="button"
        variant="secondary"
        leftIcon={<FullScreenSvg stroke="#344054" />}
      >
        Tam Ekran
      </Button>
      <Button
        type="button"
        variant="secondary"
        leftIcon={<RotateSvg stroke="#344054" />}
      >
        Yatay Göster
      </Button>
      <Button
        type="button"
        variant="secondary"
        leftIcon={<CircledArrowTopSvg stroke="#344054" />}
      >
        Bir Üste Çık
      </Button>
      <Button type="button" variant="secondary" leftIcon={<EyeSvg />}>
        İzlenmeyenleri Göster
      </Button>
    </div>
  );
};
