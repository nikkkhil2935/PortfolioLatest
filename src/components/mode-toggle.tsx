"use client";
import { useTheme } from "next-themes";
import { Sun, Moon } from "lucide-react";
export function ModeToggle({className}:{className?:string}) {
 const {resolvedTheme,setTheme}=useTheme();
 return <button type="button" aria-label="Toggle color theme" className={`inline-flex items-center justify-center rounded-lg border hover:bg-muted ${className ?? ""}`} onClick={()=>setTheme(resolvedTheme==="dark"?"light":"dark")}><Sun className="size-5 dark:hidden" aria-hidden="true"/><Moon className="hidden size-5 dark:block" aria-hidden="true"/></button>;
}
