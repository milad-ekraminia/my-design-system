import { SvgProps } from "@/types/icons/types";

export const SortUpSvg = ({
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
        d="M4.47531 0.211015L7.80245 3.77282C8.22463 4.22478 7.92547 5 7.32714 5H0.672857C0.0745303 5 -0.224633 4.22478 0.197551 3.77282L3.52749 0.211015C3.78751 -0.0703382 4.21249 -0.0703382 4.47531 0.211015Z"
        fill={fill}
      />
    </svg>
  );
}
