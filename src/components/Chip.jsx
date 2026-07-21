export default function Chip({ active, children, onClick }) {
  return (
    <button
      onClick={onClick}
      className={[
        "inline-flex items-center justify-center", // centers text properly
        "rounded-full px-5 py-2 text-sm font-bold leading-none", // fixes vertical alignment
        "transition-all duration-200",
        "border border-line bg-surface",
        "hover:-translate-y-0.5 hover:shadow-sm hover:border-brand",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[rgba(244,124,32,.35)] focus-visible:ring-offset-2 focus-visible:ring-offset-[transparent]",
        active
          ? "border-brand bg-[rgba(244,124,32,.12)] text-brand shadow-sm"
          : "text-text",
      ].join(" ")}
      aria-pressed={active}
      type="button"
    >
      {children}
    </button>
  );
}