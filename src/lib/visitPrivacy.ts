/** What the visitor's browser and place allow. The privacy page promises both rules. */

/** Global Privacy Control, Do Not Track, or an automated browser: record nothing. */
export function optedOut(): boolean {
    const n = navigator as Navigator & { globalPrivacyControl?: boolean };
    return n.globalPrivacyControl === true || n.doNotTrack === '1' || n.webdriver === true;
}

/** False in Europe, where nothing is stored on the device without being asked for. */
export function mayStore(): boolean {
    const zone = Intl.DateTimeFormat().resolvedOptions().timeZone ?? '';
    return !/^(Europe\/|Atlantic\/(Azores|Canary|Faroe|Madeira|Reykjavik)|Asia\/(Nicosia|Famagusta))/.test(zone);
}

/** Where someone came from: origin and path only, never another site's query string. */
export function outsideReferrer(): string | undefined {
    try {
        const url = document.referrer ? new URL(document.referrer) : null;
        return url && url.hostname !== window.location.hostname
            ? `${url.protocol}//${url.host}${url.pathname}`.slice(0, 300)
            : undefined;
    } catch {
        return undefined;
    }
}
