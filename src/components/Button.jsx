import { Link } from "react-router-dom";

const base =
  "inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold transition " +
  "focus:outline-none focus-visible:ring-2 focus-visible:ring-brand/30 " +
  "active:scale-[0.98]";

export default function Button({
  variant = "light",
  to,
  href,
  target,
  onClick,
  className = "",
  children,
}) {
  const styles =
    variant === "light"
      ? "bg-brand text-white hover:bg-brand-hover shadow-[0_10px_35px_-15px_rgba(244,124,32,.35)]"
      : variant === "outline"
      ? "border border-line bg-bg text-text hover:border-brand"
      : "bg-brand text-white hover:bg-brand-hover";

  const Comp = to ? Link : href ? "a" : "button";
  const props = to
    ? { to }
    : href
    ? { href, target: target ?? "_blank", rel: "noreferrer" }
    : { onClick, type: "button" };

  return (
    <Comp
      {...props}
      className={`${base} ${styles} group ${className}`}
    >
      <span>{children}</span>
      <span className="transition -translate-x-1 opacity-0 group-hover:translate-x-0 group-hover:opacity-100">→</span>
    </Comp>
  );
}