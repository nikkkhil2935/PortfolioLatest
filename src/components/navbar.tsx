import Link from "next/link";
import { ModeToggle } from "@/components/mode-toggle";
export default function Navbar() {
  return <header className="border-b"><nav aria-label="Primary navigation" className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-2 px-4 py-3 sm:px-6">
    <Link href="/" className="inline-flex min-h-11 items-center font-semibold tracking-tight">NP.</Link>
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm sm:gap-x-6">
      <Link href="/#projects" className="inline-flex min-h-11 items-center">Work</Link><Link href="/#about" className="inline-flex min-h-11 items-center">About</Link><Link href="/blog" className="inline-flex min-h-11 items-center">Blog</Link><Link href="/#contact" className="inline-flex min-h-11 items-center">Contact</Link><ModeToggle className="size-11" />
    </div>
  </nav></header>;
}
