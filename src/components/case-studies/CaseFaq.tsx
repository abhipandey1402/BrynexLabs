import FaqList from '@/components/FaqList';
import type { CaseStudyFaq } from '@/data/case-studies';

/** Case study questions, in the same list the rest of the site uses. */
export default function CaseFaq({ faqs }: { faqs: CaseStudyFaq[] }) {
    return <FaqList faqs={faqs} />;
}
