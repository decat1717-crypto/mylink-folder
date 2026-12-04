"use client";

import React, { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <Button
        type="button"
        variant="tdsGhost"
        size="icon"
        aria-label="테마 전환"
        className="h-9 w-9 rounded-full"
        disabled
      >
        <span className="w-4.5 h-4.5" />
      </Button>
    );
  }

  const isDark = resolvedTheme === "dark";

  return (
    <Button
      type="button"
      variant="tdsGhost"
      size="icon"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={isDark ? "라이트 모드로 전환" : "다크 모드로 전환"}
      title={isDark ? "라이트 모드로 전환" : "다크 모드로 전환"}
      className="h-9 w-9 rounded-full"
    >
      {isDark ? (
        <Sun className="w-4.5 h-4.5 text-[#FFC342] transition-transform duration-200" />
      ) : (
        <Moon className="w-4.5 h-4.5 text-[#4E5968] transition-transform duration-200" />
      )}
    </Button>
  );
}
