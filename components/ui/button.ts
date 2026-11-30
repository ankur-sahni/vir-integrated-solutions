type Variant = "primary" | "whatsapp" | "secondary" | "secondary-dark" | "ghost-dark";
type Size = "md" | "lg";

const variants: Record<Variant, string> = {
  primary: "bg-accent text-navy hover:brightness-105",
  whatsapp: "bg-whatsapp text-navy hover:brightness-105",
  secondary: "bg-navy text-white hover:bg-navy/90",
  "secondary-dark": "bg-white text-navy hover:bg-mist",
  "ghost-dark": "text-white ring-1 ring-inset ring-white/25 hover:bg-white/10",
};

const sizes: Record<Size, string> = {
  md: "h-11 px-5 text-[0.9375rem]",
  lg: "h-14 px-7 text-base",
};

export function buttonClass(variant: Variant = "primary", size: Size = "md", extra = "") {
  return [
    "inline-flex items-center justify-center gap-2.5 rounded-control font-medium whitespace-nowrap",
    "transition-[background-color,filter,box-shadow] duration-200 ease-out-expo",
    variants[variant],
    sizes[size],
    extra,
  ].join(" ");
}
