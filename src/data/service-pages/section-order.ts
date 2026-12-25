import { SERVICE_SECTIONS, type ServiceSectionConfig, type ServiceSectionKey, type SectionBackground } from '../service-types';

/**
 * Section order for a code-defined service that has custom sections.
 *
 * Without a theme, custom sections are appended after the FAQs. This builds
 * the default order with each custom section placed straight after the
 * built-in section named in `after`, so a decision table can sit next to the
 * content it belongs to. Built-in sections keep their default backgrounds.
 */
export function sectionsWithCustom(
    placements: { id: string; after: ServiceSectionKey; background?: SectionBackground }[],
): ServiceSectionConfig[] {
    return SERVICE_SECTIONS.flatMap((section) => [
        { key: section.key, visible: true, background: section.defaultBackground },
        ...placements
            .filter((p) => p.after === section.key)
            .map((p) => ({ key: p.id, visible: true, background: p.background ?? ('default' as SectionBackground) })),
    ]);
}
