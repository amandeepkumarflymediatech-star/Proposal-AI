export default function Logo({ light = false }) {
  return (
    <div className="flex items-center gap-2">
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <path
          d="M8 6C8 4.895 8.895 4 10 4H22C23.105 4 24 4.895 24 6V10C24 14.418 20.418 18 16 18C11.582 18 8 14.418 8 10V6Z"
          fill="#00B4D8"
        />
        <path
          d="M13 18V26"
          stroke="#00B4D8"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          d="M19 18V26"
          stroke="#0096C7"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          d="M10 26H22"
          stroke="#00B4D8"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <circle cx="16" cy="10" r="3" fill="white" />
      </svg>
      <span
        className="font-display font-bold text-xl tracking-tight"
        style={{ fontFamily: "var(--font-syne, system-ui)" }}
      >
        <span className={light ? "text-white" : "text-gray-900"}>Proposal</span>
        <span className="text-primary">AI</span>
      </span>
    </div>
  );
}
