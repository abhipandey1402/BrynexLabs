/**
 * Pages whose hero is a dark `night` section. The header reads this to sit on
 * the hero in matching colours until the visitor scrolls.
 */
export function hasNightHero(pathname: string): boolean {
    return pathname === '/' || /^\/services\/[^/]+$/.test(pathname);
}
