/**
 * Quiet backdrop for inner-page heroes: a soft neutral tint that fades into the
 * page. Place it as the first child of a `relative overflow-hidden` hero that
 * starts at the top of the page, so the tint runs behind the navbar.
 */
export default function PageHeroBackdrop() {
    return <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-background-secondary to-background" aria-hidden="true" />;
}
