import { type ButtonProps } from "../../types/button.props";

export default function Button({
  children,
  onClick,
  variant,
  disabled = false,
}: ButtonProps) {
  return (
    <button
      onClick={onClick}
      className={`rounded-xl border border-current transition-colors cursor-pointer duration-300 hover:bg-[hsl(from_currentColor_h_s_l_/.6)] bg-[hsl(from_currentColor_h_s_l_/.3)] p-2 ${variant === "primary" ? "text-[#00c298]" : variant === "secondary" ? "text-[#737574]" : "text-[#c20007]"}`}
      disabled={disabled}
    >
      {children}
    </button>
  );
}
