export default function Chip({ active, children, onClick }) {
  return (
    <button
      onClick={onClick}
      className={[
        "rounded-full px-5 py-2 text-sm font-bold transition",
        "border border-line bg-surface hover:border-brand",
        active ? "bg-brand text-white border-brand" : "text-text",
      ].join(" ")}
    >
      {children}
    </button>
  );
}