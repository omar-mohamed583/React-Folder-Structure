import { type ButtonProps } from "../../types/button.props";
import useTheme from "@/context/ThemeContext";

export default function Button({
  children,
  onClick,
  variant,
  disabled = false,
}: ButtonProps) {
  const { theme } = useTheme();
  return (
    <button
      onClick={onClick}
      className={`flex gap-2 content-center items-center rounded-lg border border-current transition-colors cursor-pointer w-max h-max duration-300 hover:bg-[hsl(from_currentColor_h_s_l_/.4)] bg-[hsl(from_currentColor_h_s_l_/.2)] p-2.5 ${variant === "primary" ? (theme === "light" ? "text-indigo-900" : "text-orange-400") : variant === "secondary" ? (theme === "dark" ? "text-[#d8ddd8]" : "text-[#575857]") : "text-[#d10108]"} fill-current backdrop-blur-md`}
      disabled={disabled}
    >
      {children}
    </button>
  );
}
