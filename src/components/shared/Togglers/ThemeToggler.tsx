"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

import { Switch } from "@/components/ui/switch";

export function ThemeToggler() {
  const { resolvedTheme, setTheme } = useTheme();

  const isDark = resolvedTheme === "dark";

  return (
    <div className="flex relative">
      <Switch
        checked={isDark}
        onCheckedChange={(checked) => setTheme(checked ? "dark" : "light")}
        className="data-[state=unchecked]:bg-muted data-[state=checked]:bg-foreground/50 peer [&_span]:bg-accent! data-[size=default]:h-4.5 data-[size=default]:w-10 [&_span]:group-data-[size=default]/switch:size-5 [&_span]:data-checked:translate-x-4.5 [&_span]:data-checked:rtl:-translate-x-4.5"
        aria-label="Toggle theme"
      />
      <span className="peer-data-[state=checked]:invisible peer-data-checked:text-background pointer-events-none absolute top-0.5 start-0.75 transition-transform duration-300 peer-data-unchecked:invisible peer-data-unchecked:translate-x-full">
        <Sun className="size-3.5" aria-hidden="true" />
      </span>
      <span className="peer-data-[state=unchecked]:invisible pointer-events-none absolute top-0.5 end-0.75 transition-transform duration-300 peer-data-checked:invisible peer-data-checked:-translate-x-full">
        <Moon className="size-3.5 dark:text-muted" aria-hidden="true" />
      </span>
    </div>
  );
}
