interface BrandMarkProps {
  size?: "sm" | "md" | "lg";
}

const SIZE_CLASSES = {
  sm: "h-9 w-9 rounded-xl",
  md: "h-11 w-11 rounded-xl",
  lg: "h-14 w-14 rounded-2xl",
};

const ICON_CLASSES = {
  sm: "h-5 w-5",
  md: "h-6 w-6",
  lg: "h-7 w-7",
};

export function BrandMark({ size = "md" }: BrandMarkProps) {
  return (
    <div
      className={`flex shrink-0 items-center justify-center bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-md shadow-blue-600/20 ${SIZE_CLASSES[size]}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={ICON_CLASSES[size]}
      >
        <path d="M3.5 6.5 7.5 18 12 9.5 16.5 18 20.5 6.5" />
      </svg>
    </div>
  );
}
