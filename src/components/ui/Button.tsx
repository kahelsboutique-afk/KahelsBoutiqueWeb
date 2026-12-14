import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "espresso" | "outline-cream" | "outline-espresso";
type Size = "md" | "lg";

const VARIANT_CLASSES: Record<Variant, string> = {
  primary:
    "bg-kahel text-white border border-kahel hover:bg-kahel-dark hover:border-kahel-dark shadow-sm",
  espresso:
    "bg-espresso text-cream border border-espresso hover:bg-espresso-deep hover:border-espresso-deep shadow-sm",
  "outline-cream":
    "bg-transparent text-white border border-white/80 hover:bg-white hover:text-espresso",
  "outline-espresso":
    "bg-transparent text-espresso border border-espresso/40 hover:border-espresso hover:bg-espresso hover:text-cream",
};

const SIZE_CLASSES: Record<Size, string> = {
  md: "min-h-[44px] px-6 py-2.5 text-xs tracking-[0.18em]",
  lg: "min-h-[48px] px-7 py-3.5 text-xs tracking-[0.2em]",
};

const BASE_CLASSES =
  "group inline-flex items-center justify-center gap-2.5 uppercase font-medium transition-all duration-300 ease-out hover:-translate-y-0.5 active:translate-y-0 motion-reduce:transition-none motion-reduce:hover:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-kahel cursor-pointer select-none whitespace-nowrap";

interface BaseProps {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
}

type ButtonAsButton = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type ButtonAsLink = BaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

export function Button({
  variant = "primary",
  size = "lg",
  className = "",
  children,
  ...props
}: ButtonAsButton | ButtonAsLink) {
  const classes = `${BASE_CLASSES} ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`;

  if ("href" in props && props.href !== undefined) {
    const { href, ...anchorProps } = props;
    if (href.startsWith("#")) {
      return (
        <a href={href} className={classes} {...anchorProps}>
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={classes} {...anchorProps}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type={(props as ButtonHTMLAttributes<HTMLButtonElement>).type ?? "button"}
      className={classes}
      {...(props as ButtonHTMLAttributes<HTMLButtonElement>)}
    >
      {children}
    </button>
  );
}
