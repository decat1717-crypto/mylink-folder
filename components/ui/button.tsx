import * as React from "react";
import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center border border-transparent bg-clip-padding font-medium whitespace-nowrap transition-all outline-none select-none active:scale-[0.99] disabled:pointer-events-none disabled:opacity-30",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/80",
        outline:
          "border-border bg-background hover:bg-muted hover:text-foreground",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-[#E5E8EB]",
        ghost:
          "hover:bg-muted hover:text-foreground",
        destructive:
          "bg-destructive/10 text-destructive hover:bg-destructive/20",
        link: "text-primary underline-offset-4 hover:underline",
        // TDS (토스 디자인 시스템) 특화 변형
        tdsPrimary:
          "bg-[#3182F6] text-white hover:bg-[#1b64da] active:bg-[#1252b8] shadow-sm font-bold",
        tdsSecondary:
          "bg-[#F2F4F6] text-[#4E5968] hover:bg-[#E5E8EB] active:bg-[#D1D6DB] font-semibold",
        tdsLightBlue:
          "bg-[#E8F3FF] text-[#3182F6] hover:bg-[#D1E6FF] active:bg-[#B8DAFF] font-semibold",
        tdsGhost:
          "text-[#4E5968] hover:bg-[#F2F4F6] active:bg-[#E5E8EB] rounded-full",
        tdsDanger:
          "bg-[#F04452] text-white hover:bg-[#DE3442] active:bg-[#C92936] shadow-sm font-bold",
        tdsDestructiveGhost:
          "text-[#B0B8C1] hover:text-[#F04452] hover:bg-[#FEECEE] rounded-full",
      },
      size: {
        default: "h-9 px-3 text-sm rounded-lg",
        // TDS 버튼 규격 (design.md)
        xl: "h-14 rounded-[16px] px-5 text-[17px] font-bold gap-2", // 56px (Bottom CTA)
        l: "h-12 rounded-[14px] px-4 text-[17px] font-bold gap-2",  // 48px
        m: "h-10 rounded-[12px] px-4 text-[15px] font-semibold gap-1.5", // 40px
        s: "h-8 rounded-[10px] px-3 text-[13px] font-semibold gap-1",   // 32px (링크 추가 등)
        icon: "w-10 h-10 rounded-full p-0 flex items-center justify-center",
        "icon-sm": "w-8 h-8 rounded-full p-0 flex items-center justify-center",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends ButtonPrimitive.Props,
    VariantProps<typeof buttonVariants> {
  className?: string;
}

function Button({
  className,
  variant = "default",
  size = "default",
  ...props
}: ButtonProps) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };
