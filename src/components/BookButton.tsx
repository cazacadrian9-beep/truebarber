import { ArrowUpRight } from "lucide-react";
import { BOOKING_URL } from "../constants";

type Props = {
  label: string;
  className?: string;
  fullWidth?: boolean;
};

export function BookButton({ label, className = "", fullWidth }: Props) {
  return (
    <a
      href={BOOKING_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`btn-book group ${fullWidth ? "w-full" : "w-fit"} ${className}`}
    >
      <span className="btn-book-label">{label}</span>
      <span className="btn-book-arrow">
        <ArrowUpRight className="h-4 w-4 transition-transform duration-500 ease-out group-hover:rotate-[90deg]" />
      </span>
    </a>
  );
}
