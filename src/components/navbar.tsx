import { cn } from "@/lib/utils";
import Link from "next/link";

export function Navbar({ className }: { className?: string }) {
  return (
    <nav
      className={cn(
        "flex items-center justify-between h-14 px-10 border-b border-border-primary bg-bg-page w-full",
        className,
      )}
    >
      <Link href="/" className="flex items-center gap-2">
        <span className="text-accent-green font-mono text-xl font-bold">
          {">"}
        </span>
        <span className="text-text-primary font-mono text-lg font-medium">
          devroast
        </span>
      </Link>

      <div className="flex items-center gap-6">
        <Link
          href="/components"
          className="text-text-secondary hover:text-text-primary font-mono text-[13px] transition-colors"
        >
          components
        </Link>
        <Link
          href="/leaderboard"
          className="text-text-secondary hover:text-text-primary font-mono text-[13px] transition-colors"
        >
          leaderboard
        </Link>{" "}
      </div>
    </nav>
  );
}
