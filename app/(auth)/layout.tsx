import { requireUnAuth } from "@/features/auth/actions";
import { ThemeToggle } from "@/components/providers/theme-toggle";

export default async function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  await requireUnAuth();
  return (
    <div className="relative flex min-h-full flex-1 flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-stone-50 via-background to-indigo-50 px-4 py-12 dark:from-slate-950 dark:via-slate-950 dark:to-indigo-950/50">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-32 size-96 rounded-full bg-violet-200/40 blur-[100px] dark:bg-violet-700/15"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 -left-32 size-96 rounded-full bg-cyan-100/70 blur-[100px] dark:bg-cyan-700/10"
      />
      <div className="absolute right-4 top-4 z-10">
        <ThemeToggle />
      </div>
      <div className="relative w-full max-w-sm">{children}</div>
    </div>
  );
}
