/**
 * The site's top-of-page gradient for inner pages: starts at the very top,
 * behind the transparent navbar, and fades into the background, so a page
 * never opens with a flat white band. The parent must be `relative isolate`.
 */
export default function TopGlow() {
    return (
        <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[760px] overflow-hidden" aria-hidden="true">
            <div className="absolute left-1/2 top-0 h-[600px] w-[800px] -translate-x-1/2 bg-hero-glow motion-safe:animate-glow-pulse" />
            <div className="absolute left-1/2 top-[4%] h-[800px] w-[1200px] -translate-x-1/2 bg-[radial-gradient(ellipse_at_center,rgba(var(--accent-rgb),0.06)_0%,transparent_60%)]" />
            <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-background to-transparent" />
        </div>
    );
}
