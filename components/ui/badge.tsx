import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

// design.md 컴포넌트 규격: badge 22px / 6px radius, washed 배경 + 시맨틱 텍스트
const badgeVariants = cva(
  "inline-flex items-center justify-center rounded-[6px] h-[22px] px-2 text-[12px] font-semibold transition-colors shrink-0",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground",
        secondary:
          "bg-secondary text-secondary-foreground",
        destructive:
          "bg-destructive/10 text-destructive",
        outline:
          "border border-[#E5E8EB] dark:border-[#2C3039] text-[#191F28] dark:text-[#F2F4F6]",
        // TDS 특화 변형 (design.md)
        tossBlue:
          "bg-[#E8F3FF] dark:bg-[#3182F6]/18 text-[#3182F6] dark:text-[#60A5FA]",
        tossGreen:
          "bg-[#E8F8F0] dark:bg-[#1a7f4b]/20 text-[#1a7f4b] dark:text-[#34D399]",
        tossYellow:
          "bg-[#FFF8E6] dark:bg-[#FFC342]/15 text-[#D98A00] dark:text-[#FFC342]",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
