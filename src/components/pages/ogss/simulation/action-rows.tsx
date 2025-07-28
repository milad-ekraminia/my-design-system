import CircledArrowTopSvg from "@/assets/icons/circled-arrow-top-svg";
import { EyeSvg } from "@/assets/icons/eye-svg";
import FullScreenSvg from "@/assets/icons/full-screen-svg";
import RotateSvg from "@/assets/icons/rotate-svg";
import { WardInfoSvg } from "@/assets/icons/warn-info-svg";
import { Button } from "@/components/ui/button/button";

export const ActionRows = ({
  setShhowFull,
  setGoUp,
  setRotate,
  showUnWatched,
  setShowUnWatched,
  showFull,
  goUp,
  rotate,
  setShowInformation,
}: {
  showFull: boolean;
  goUp: boolean;
  rotate: boolean;
  setShhowFull: (value: boolean) => void;
  setGoUp: (value: boolean) => void;
  setRotate: (value: boolean) => void;
  showUnWatched: boolean;
  setShowUnWatched: (value: boolean) => void;
  setShowInformation: (value: boolean) => void;
}) => {
  return (
    <div className="action-rows">
      <Button
        type="button"
        variant="secondary"
        leftIcon={<WardInfoSvg stroke="#344054" />}
        onClick={() => setShowInformation(true)}
      >
        Bilgiler
      </Button>
      <Button
        type="button"
        variant="secondary"
        leftIcon={<FullScreenSvg stroke="#344054" />}
        onClick={() => setShhowFull(!showFull)}
      >
        Tam Ekran
      </Button>
      <Button
        type="button"
        variant="secondary"
        leftIcon={<RotateSvg stroke="#344054" />}
        onClick={() => setRotate(!rotate)}
      >
        {rotate ? "Yatay Göster" : "Dikey Göster"}
      </Button>
      <Button
        type="button"
        variant="secondary"
        leftIcon={<CircledArrowTopSvg stroke="#344054" />}
        onClick={() => setGoUp(!goUp)}
      >
        Bir Üste Çık
      </Button>
      <Button
        type="button"
        variant="secondary"
        leftIcon={<EyeSvg />}
        onClick={() => setShowUnWatched(!showUnWatched)}
      >
        {showUnWatched ? "İzlenmeyenleri Gizle" : "İzlenmeyenleri Göster"}
      </Button>
    </div>
  );
};
