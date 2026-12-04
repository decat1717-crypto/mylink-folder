import * as React from "react";
import { cn } from "@/lib/utils";

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          "flex h-12 w-full rounded-[12px] border border-[#E5E8EB] dark:border-[#2C3039] bg-[#F9FAFB] dark:bg-[#101012] px-4 py-2 text-[15px] text-[#191F28] dark:text-[#F2F4F6] transition-all file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-[#8B95A1] dark:placeholder:text-[#6B7684] focus:border-[#3182F6] focus:bg-white dark:focus:bg-[#1B1D22] focus:outline-none disabled:cursor-not-allowed disabled:opacity-50",
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
Input.displayName = "Input";

export { Input };
