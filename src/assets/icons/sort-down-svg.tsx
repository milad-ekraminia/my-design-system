import { SvgProps } from "@/types/icons/types";

export const SortDownSvg = ({
  width = "8",
  height = "5",
  fill = "var(--fg-senary-300)",
}: SvgProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={width}
      height={height}
      viewBox="0 0 8 5"
      fill={fill}
    >
      <path
        d="M0.672857 0H7.32714C7.92547 0 8.22463 0.775217 7.80245 1.22718L4.47531 4.78899C4.21249 5.07034 3.78751 5.07034 3.52749 4.78899L0.197551 1.22718C-0.224633 0.775217 0.0745303 0 0.672857 0Z"
        fill={fill}
      />
    </svg>
  );
};
