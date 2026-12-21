import { ArrowUpRightIcon } from "./Icons.jsx";

export function GoldAction({ label, href, external = false, onClick }) {
  return (
    <a
      href={href}
      className="gold-action"
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      onClick={onClick}
    >
      <span>{label}</span>
      <ArrowUpRightIcon size={16} strokeWidth={18} />
    </a>
  );
}
