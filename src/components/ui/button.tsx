import { cva, type VariantProps } from "class-variance-authority";
import Link from "next/link";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary:
          "bg-accent text-white hover:brightness-110 hover:-translate-y-0.5 shadow-sm shadow-accent/20",
        secondary:
          "border border-border bg-transparent text-fg hover:border-accent hover:text-accent hover:-translate-y-0.5",
        ghost:
          "text-fg-muted hover:text-accent underline-offset-4 hover:underline",
      },
      size: {
        sm: "h-9 px-4 text-sm",
        md: "h-11 px-6 text-sm",
        lg: "h-12 px-7 text-base",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  }
);

type BaseProps = VariantProps<typeof buttonVariants> & {
  className?: string;
};

type ButtonAsButton = BaseProps &
  ComponentProps<"button"> & { href?: undefined };
type ButtonAsLink = BaseProps &
  Omit<ComponentProps<typeof Link>, "className"> & { href: string };

export function Button(props: ButtonAsButton | ButtonAsLink) {
  const { variant, size, className } = props;
  const classes = cn(buttonVariants({ variant, size }), className);

  if ("href" in props && props.href !== undefined) {
    const { href, variant: _v, size: _s, className: _c, ...rest } = props;
    void _v;
    void _s;
    void _c;
    return (
      <Link href={href} className={classes} {...rest} />
    );
  }

  const { variant: _v, size: _s, className: _c, href: _h, ...rest } =
    props as ButtonAsButton;
  void _v;
  void _s;
  void _c;
  void _h;
  return <button className={classes} {...rest} />;
}

export { buttonVariants };
