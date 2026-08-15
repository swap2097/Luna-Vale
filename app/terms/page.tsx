import Link from "next/link";

export const metadata = {
    title: "Terms & Conditions",
    description:
        "Terms and conditions for the Luna Vale website.",
    };

    export default function TermsPage() {
    return (
        <main className="min-h-screen bg-[#0a0909] text-[#f5f0e9]">
        {/* HERO */}
        <section className="mx-auto max-w-[1200px] px-5 pb-20 pt-36 sm:px-8 lg:px-12 lg:pb-28 lg:pt-48">
            <p className="text-[9px] uppercase tracking-[0.45em] text-white/35">
            Luna Vale / Legal
            </p>

            <h1 className="mt-8 font-serif text-[clamp(4.5rem,10vw,9rem)] leading-[0.78] tracking-[-0.04em]">
            Terms
            <br />
            & Conditions.
            </h1>

            <p className="mt-8 text-[9px] uppercase tracking-[0.3em] text-white/30">
            Last updated: August 2026
            </p>
        </section>

        {/* CONTENT */}
        <section className="border-y border-white/10">
            <div className="mx-auto max-w-[900px] px-5 py-20 sm:px-8 lg:py-28">
            <div className="space-y-16">

                {/* INTRO */}
                <section>
                <h2 className="font-serif text-3xl sm:text-4xl">
                    Welcome.
                </h2>

                <p className="mt-6 text-sm leading-8 text-white/55">
                    These Terms & Conditions govern your use of the Luna Vale
                    website. By accessing or using the website, you agree to
                    comply with these terms.
                </p>

                <p className="mt-5 text-sm leading-8 text-white/55">
                    If you do not agree with these terms, please do not use
                    the website.
                </p>
                </section>

                {/* WEBSITE USE */}
                <section>
                <h2 className="font-serif text-3xl sm:text-4xl">
                    Use of the website
                </h2>

                <p className="mt-6 text-sm leading-8 text-white/55">
                    The website is provided for informational, editorial and
                    creator-related purposes. You agree to use the website
                    lawfully and in a way that does not interfere with its
                    operation or security.
                </p>

                <p className="mt-5 text-sm leading-8 text-white/55">
                    You must not attempt to gain unauthorized access to
                    website systems, interfere with the website, distribute
                    malicious software or use the website for unlawful
                    purposes.
                </p>
                </section>

                {/* CONTENT */}
                <section>
                <h2 className="font-serif text-3xl sm:text-4xl">
                    Content & intellectual property
                </h2>

                <p className="mt-6 text-sm leading-8 text-white/55">
                    Unless otherwise stated, the text, photographs, graphics,
                    branding, design and other materials displayed on this
                    website belong to or are licensed for use by Luna Vale
                    and are protected by applicable intellectual property
                    laws.
                </p>

                <p className="mt-5 text-sm leading-8 text-white/55">
                    You may view the website and its content for personal,
                    non-commercial purposes. You may not reproduce,
                    redistribute, modify, sell or commercially exploit
                    website content without appropriate permission.
                </p>
                </section>

                {/* CREATOR CONTENT */}
                <section>
                <h2 className="font-serif text-3xl sm:text-4xl">
                    Creator content
                </h2>

                <p className="mt-6 text-sm leading-8 text-white/55">
                    Some areas of the website may contain links to external
                    platforms or services operated by third parties.
                </p>

                <p className="mt-5 text-sm leading-8 text-white/55">
                    Access to those platforms may be subject to separate
                    terms, conditions, age requirements and privacy policies
                    established by the relevant platform.
                </p>
                </section>

                {/* EXTERNAL LINKS */}
                <section>
                <h2 className="font-serif text-3xl sm:text-4xl">
                    External websites
                </h2>

                <p className="mt-6 text-sm leading-8 text-white/55">
                    The website may contain links to third-party websites,
                    social media profiles, subscription platforms or other
                    external services.
                </p>

                <p className="mt-5 text-sm leading-8 text-white/55">
                    Luna Vale is not responsible for the availability,
                    content, privacy practices or policies of third-party
                    websites.
                </p>
                </section>

                {/* CONTACT */}
                <section>
                <h2 className="font-serif text-3xl sm:text-4xl">
                    Contact inquiries
                </h2>

                <p className="mt-6 text-sm leading-8 text-white/55">
                    Information submitted through the contact form should be
                    accurate and provided in good faith.
                </p>

                <p className="mt-5 text-sm leading-8 text-white/55">
                    Submitting an inquiry does not create a contract,
                    partnership or business relationship unless separately
                    agreed in writing.
                </p>
                </section>

                {/* AVAILABILITY */}
                <section>
                <h2 className="font-serif text-3xl sm:text-4xl">
                    Website availability
                </h2>

                <p className="mt-6 text-sm leading-8 text-white/55">
                    We aim to keep the website available and functioning
                    properly, but continuous or uninterrupted availability
                    cannot be guaranteed.
                </p>

                <p className="mt-5 text-sm leading-8 text-white/55">
                    The website may occasionally be modified, updated,
                    suspended or unavailable due to maintenance, technical
                    issues or circumstances outside our control.
                </p>
                </section>

                {/* LIABILITY */}
                <section>
                <h2 className="font-serif text-3xl sm:text-4xl">
                    Limitation of liability
                </h2>

                <p className="mt-6 text-sm leading-8 text-white/55">
                    To the extent permitted by applicable law, Luna Vale
                    will not be responsible for losses or damages arising
                    from your use of the website, inability to access the
                    website or reliance on information provided through the
                    website.
                </p>
                </section>

                {/* CHANGES */}
                <section>
                <h2 className="font-serif text-3xl sm:text-4xl">
                    Changes to these terms
                </h2>

                <p className="mt-6 text-sm leading-8 text-white/55">
                    These Terms & Conditions may be updated from time to
                    time. Any updated version will be posted on this page
                    with a revised "Last updated" date.
                </p>
                </section>

                {/* GOVERNING LAW */}
                <section>
                <h2 className="font-serif text-3xl sm:text-4xl">
                    Applicable law
                </h2>

                <p className="mt-6 text-sm leading-8 text-white/55">
                    These terms should be adapted to the laws and
                    jurisdiction applicable to the actual owner or operator
                    of the website.
                </p>
                </section>

                {/* CONTACT */}
                <section className="border-t border-white/10 pt-12">
                <p className="text-[9px] uppercase tracking-[0.4em] text-white/30">
                    Questions
                </p>

                <a
                    href="mailto:hello@lunavale.com"
                    className="mt-5 inline-block font-serif text-2xl text-white/75 transition hover:text-white"
                >
                    hello@lunavale.com
                </a>
                </section>

                {/* DEMO DISCLAIMER */}
                <section className="border-t border-white/10 pt-12">
                <p className="text-xs leading-7 text-white/30">
                    This page is a website template for demonstration
                    purposes. Before using this website for an actual
                    business, these terms should be reviewed and adapted to
                    the creator's business model, services, jurisdiction,
                    external platforms and applicable laws.
                </p>
                </section>

            </div>
            </div>
        </section>

        {/* NAVIGATION */}
        <section className="mx-auto flex max-w-[1200px] flex-col gap-6 px-5 py-16 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12">
            <Link
            href="/"
            className="text-[9px] uppercase tracking-[0.3em] text-white/30 transition hover:text-white"
            >
            ← Back home
            </Link>

            <Link
            href="/privacy"
            className="group flex items-center gap-5 text-[9px] uppercase tracking-[0.3em] text-white/30 transition hover:text-white"
            >
            Privacy Policy

            <span className="transition-transform duration-500 group-hover:translate-x-2">
                →
            </span>
            </Link>
        </section>
        </main>
    );
}