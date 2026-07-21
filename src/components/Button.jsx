import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const MotionLink = motion.create(Link);

const base =
  "relative overflow-hidden inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-bold transition-colors duration-300 " +
  "focus:outline-none focus-visible:ring-2 focus-visible:ring-brand/50 focus-visible:ring-offset-2 focus-visible:ring-offset-surface";

export default function Button({
  variant = "light",
  to,
  href,
  target,
  onClick,
  className = "",
  children,
}) {
  const isLight = variant === "light";
  
  const styles = isLight
    ? "bg-brand text-white shadow-[0_8px_16px_-6px_rgba(244,124,32,0.4)] border border-transparent hover:bg-brand-hover"
    : variant === "outline"
    ? "border border-line bg-surface text-text hover:border-brand/50 hover:bg-white shadow-sm"
    : "bg-brand text-white shadow-[0_8px_16px_-6px_rgba(244,124,32,0.4)] hover:bg-brand-hover";

  const Comp = to ? MotionLink : href ? motion.a : motion.button;
  const props = to
    ? { to }
    : href
    ? { href, target: target ?? "_blank", rel: "noreferrer" }
    : { onClick, type: "button" };

  return (
    <Comp
      {...props}
      className={`${base} ${styles} group ${className}`}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: "spring", stiffness: 400, damping: 17 }}
    >
      {/* Shimmer gradient effect overlay */}
      {isLight && (
        <motion.div
          className="absolute inset-0 z-0 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12"
          initial={{ x: "-100%" }}
          whileHover={{ x: "200%" }}
          transition={{ duration: 0.7, ease: "easeInOut" }}
        />
      )}
      <span className="relative z-10 flex items-center justify-center gap-2 leading-none">
        {children}
        <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
      </span>
    </Comp>
  );
}