import Link from "next/link";

export const metadata = {
  title: "Privacy Policy",
  description:
    "Privacy policy for the Luna Vale website.",
};

export default function PrivacyPage() {
    return (
        <main className="min-h-screen bg-[#0a0909] text-[#f5f0e9]">
        {/* HERO */}
        <section className="mx-auto max-w-[1200px] px-5 pb-20 pt-36 sm:px-8 lg:px-12 lg:pb-28 lg:pt-48">
            <p className="text-[9px] uppercase tracking-[0.45em] text-white/35">
            Luna Vale / Legal
            </p>

            <h1 className="mt-8 font-serif text-[clamp(4.5rem,10vw,9rem)] leading-[0.78] tracking-[-0.04em]">
            Privacy
            <br />
            Policy.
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
                    Your privacy matters.
                </h2>

                <p className="mt-6 text-sm leading-8 text-white/55">
                    This Privacy Policy explains how information may be
                    collected, used and protected when you visit the Luna
                    Vale website or submit information through the website's
                    contact or newsletter forms.
                </p>
                </section>

                {/* INFORMATION */}
                <section>
                <h2 className="font-serif text-3xl sm:text-4xl">
                    Information we collect
                </h2>

                <p className="mt-6 text-sm leading-8 text-white/55">
                    Depending on how you interact with the website, we may
                    receive information such as your name, email address,
                    project details and any message you voluntarily submit
                    through a contact form.
                </p>

                <p className="mt-5 text-sm leading-8 text-white/55">
                    We may also receive basic technical information required
                    for the website to function, such as browser type,
                    device information and general usage information.
                </p>
                </section>

                {/* CONTACT FORM */}
                <section>
                <h2 className="font-serif text-3xl sm:text-4xl">
                    Contact inquiries
                </h2>

                <p className="mt-6 text-sm leading-8 text-white/55">
                    If you submit an inquiry through the contact form, the
                    information you provide may be used to respond to your
                    request, discuss a potential collaboration or provide
                    information related to your inquiry.
                </p>

                <p className="mt-5 text-sm leading-8 text-white/55">
                    Contact submissions may be processed through third-party
                    email infrastructure used to deliver the inquiry.
                </p>
                </section>

                {/* NEWSLETTER */}
                <section>
                <h2 className="font-serif text-3xl sm:text-4xl">
                    Newsletter
                </h2>

                <p className="mt-6 text-sm leading-8 text-white/55">
                    If you choose to subscribe to the newsletter, your email
                    address may be used to send updates, announcements,
                    stories or other communications related to Luna Vale.
                </p>

                <p className="mt-5 text-sm leading-8 text-white/55">
                    You can unsubscribe from marketing communications at any
                    time by using the available unsubscribe mechanism or by
                    contacting us directly.
                </p>
                </section>

                {/* THIRD PARTY SERVICES */}
                <section>
                <h2 className="font-serif text-3xl sm:text-4xl">
                    Third-party services
                </h2>

                <p className="mt-6 text-sm leading-8 text-white/55">
                    The website may use third-party services for hosting,
                    analytics, email delivery, image delivery or other
                    technical functions.
                </p>

                <p className="mt-5 text-sm leading-8 text-white/55">
                    These services may process information according to
                    their own privacy policies and terms.
                </p>
                </section>

                {/* SECURITY */}
                <section>
                <h2 className="font-serif text-3xl sm:text-4xl">
                    Data security
                </h2>

                <p className="mt-6 text-sm leading-8 text-white/55">
                    Reasonable measures are taken to protect information
                    submitted through the website. However, no method of
                    transmitting or storing information online can be
                    guaranteed to be completely secure.
                </p>
                </section>

                {/* RETENTION */}
                <section>
                <h2 className="font-serif text-3xl sm:text-4xl">
                    Data retention
                </h2>

                <p className="mt-6 text-sm leading-8 text-white/55">
                    Information may be retained for as long as reasonably
                    necessary to respond to inquiries, maintain business
                    records, provide requested services or meet applicable
                    legal obligations.
                </p>
                </section>

                {/* YOUR RIGHTS */}
                <section>
                <h2 className="font-serif text-3xl sm:text-4xl">
                    Your choices
                </h2>

                <p className="mt-6 text-sm leading-8 text-white/55">
                    Depending on applicable law, you may have rights relating
                    to the personal information you provide, including the
                    ability to request access, correction or deletion of
                    certain information.
                </p>

                <p className="mt-5 text-sm leading-8 text-white/55">
                    To make a privacy-related request, contact us using the
                    email address below.
                </p>
                </section>

                {/* CONTACT */}
                <section className="border-t border-white/10 pt-12">
                <p className="text-[9px] uppercase tracking-[0.4em] text-white/30">
                    Privacy inquiries
                </p>

                <a
                    href="mailto:hello@lunavale.com"
                    className="mt-5 inline-block font-serif text-2xl text-white/75 transition hover:text-white"
                >
                    hello@lunavale.com
                </a>
                </section>

                {/* DISCLAIMER */}
                <section className="border-t border-white/10 pt-12">
                <p className="text-xs leading-7 text-white/30">
                    This page is a website template for demonstration
                    purposes. Before using this website for an actual
                    business, the privacy policy should be reviewed and
                    adapted to the site's actual data practices, services,
                    jurisdictions and applicable laws.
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
            href="/terms"
            className="group flex items-center gap-5 text-[9px] uppercase tracking-[0.3em] text-white/30 transition hover:text-white"
            >
            Terms & Conditions

            <span className="transition-transform duration-500 group-hover:translate-x-2">
                →
            </span>
            </Link>
        </section>
        </main>
    );
}