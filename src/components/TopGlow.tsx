/** Quiet tint behind the top of inner pages: neutral, no colour wash. */
export default function TopGlow() {
    return <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[560px] bg-gradient-to-b from-background-secondary to-background" aria-hidden="true" />;
}
