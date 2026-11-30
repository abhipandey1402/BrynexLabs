import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import StickyCTA from '@/components/StickyCTA';
import WhatsAppFAB from '@/components/WhatsAppFAB';
import RouteChangeHandler from '@/components/RouteChangeHandler';
import { getOrganizationJsonLd } from '@/lib/seo';


/**
 * Public website chrome. Admin routes (/super-admin, served as
 * admin.<domain>) live outside this group and never render it.
 */
export default function SiteLayout({ children }: { children: React.ReactNode }) {
    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(getOrganizationJsonLd()) }}
            />

            {/* Skip to content link for accessibility */}
            <a href="#main-content" className="skip-to-content">
                Skip to main content
            </a>

            <Navbar />

            <main id="main-content" role="main" tabIndex={-1} className="outline-none">
                {children}
            </main>

            <RouteChangeHandler />
            <aside aria-label="Quick contact">
                <StickyCTA />
                <WhatsAppFAB />
            </aside>
            <Footer />
        </>
    );
}
