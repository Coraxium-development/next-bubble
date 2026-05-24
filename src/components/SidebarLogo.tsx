export function SidebarLogo() {
  return (
    <span
      className="relative flex size-9 shrink-0 items-center justify-center"
      aria-hidden
    >
      <span className="absolute size-7 rounded-full border-2 border-violet-500/90" />
      <span className="absolute size-5 translate-x-1.5 translate-y-0.5 rounded-full border-2 border-violet-400/70" />
    </span>
  );
}
