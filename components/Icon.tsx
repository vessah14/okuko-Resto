const PATHS = {
  arrow: "M5 12h14M13 6l6 6-6 6",
  external: "M7 17 17 7M8 7h9v9",
  close: "M6 6l12 12M18 6 6 18",
  minus: "M5 12h14",
  plus: "M12 5v14M5 12h14",
  play: "M8 5v14l11-7Z",
  pause: "M9 5v14M15 5v14",
};

export default function Icon({ name, className = "" }: { name: keyof typeof PATHS; className?: string }) {
  return (
    <svg
      className={`inline-block size-[1.25em] shrink-0 align-[-0.25em] ${className}`.trim()}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={PATHS[name]} />
    </svg>
  );
}
