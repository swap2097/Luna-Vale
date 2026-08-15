import ContactForm from "@/components/ContactForm";
import Link from "next/link";

const projectTypes = [
    "Brand collaboration",
    "Campaign",
    "Photography / Editorial",
    "Booking",
    "Press / Media",
    "Other",
    ];

    export default function ContactPage() {
    return (
        <main className="min-h-screen bg-[#0a0909] text-[#f5f0e9]">
        {/* =========================================================
            HERO
        ========================================================= */}
        <section className="mx-auto max-w-[1500px] px-5 pb-20 pt-36 sm:px-8 lg:px-12 lg:pb-28 lg:pt-48">
            <div className="grid gap-16 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
            <div>
                <p className="text-[9px] uppercase tracking-[0.45em] text-white/35">
                Luna Vale / Contact
                </p>

                <h1 className="mt-8 font-serif text-[clamp(5rem,12vw,11rem)] leading-[0.72] tracking-[-0.045em]">
                Let's
                <br />
                talk.
                </h1>
            </div>

            <div className="max-w-md lg:pb-3">
                <p className="text-lg leading-8 text-white/50">
                For collaborations, campaigns, creative projects,
                bookings and everything in between.
                </p>

                <a
                href="mailto:hello@lunavale.com"
                className="group mt-8 inline-flex items-center gap-5 border-b border-white/30 pb-3 text-sm transition hover:border-white"
                >
                hello@lunavale.com

                <span className="transition-transform duration-500 group-hover:translate-x-2">
                    →
                </span>
                </a>
            </div>
            </div>
        </section>

        {/* =========================================================
            CONTACT CONTENT
        ========================================================= */}
        <section className="border-y border-white/10">
            <div className="mx-auto grid max-w-[1500px] lg:grid-cols-[0.7fr_1.3fr]">

            {/* LEFT INFORMATION */}
            <aside className="border-b border-white/10 px-5 py-16 sm:px-8 lg:border-b-0 lg:border-r lg:px-12 lg:py-20">
                <div>
                <p className="text-[9px] uppercase tracking-[0.4em] text-white/30">
                    Collaborations
                </p>

                <p className="mt-5 max-w-sm text-sm leading-7 text-white/45">
                    Interested in working together? Tell me a little about
                    your project and I'll get back to you as soon as
                    possible.
                </p>
                </div>

                <div className="mt-14 border-t border-white/10 pt-8">
                <p className="text-[9px] uppercase tracking-[0.4em] text-white/30">
                    Email
                </p>

                <a
                    href="mailto:hello@lunavale.com"
                    className="mt-4 block text-sm text-white/65 transition hover:text-white"
                >
                    hello@lunavale.com
                </a>
                </div>

                <div className="mt-10 border-t border-white/10 pt-8">
                <p className="text-[9px] uppercase tracking-[0.4em] text-white/30">
                    Social
                </p>

                <div className="mt-5 flex flex-col gap-4">
                    <a
                    href="#"
                    className="w-fit text-sm text-white/45 transition hover:text-white"
                    >
                    Instagram →
                    </a>

                    <a
                    href="#"
                    className="w-fit text-sm text-white/45 transition hover:text-white"
                    >
                    TikTok →
                    </a>

                    <a
                    href="#"
                    className="w-fit text-sm text-white/45 transition hover:text-white"
                    >
                    X →
                    </a>
                </div>
                </div>

                <div className="mt-10 border-t border-white/10 pt-8">
                <p className="text-[9px] uppercase tracking-[0.4em] text-white/30">
                    Based in
                </p>

                <p className="mt-4 text-sm text-white/45">
                    Available worldwide
                </p>
                </div>
            </aside>

            {/* FORM */}
            <ContactForm />
            </div>
        </section>

        {/* =========================================================
            CREATOR CTA
        ========================================================= */}
        <section className="px-5 py-28 sm:px-8 lg:px-12 lg:py-40">
            <div className="mx-auto max-w-4xl text-center">
            <p className="text-[9px] uppercase tracking-[0.45em] text-white/30">
                Not a collaboration?
            </p>

            <h2 className="mt-7 font-serif text-5xl leading-[0.9] sm:text-6xl lg:text-8xl">
                Come a little
                <br />
                closer.
            </h2>

            <p className="mx-auto mt-8 max-w-lg text-sm leading-7 text-white/40">
                Looking for the private side of Luna? Explore exclusive
                collections and behind-the-scenes moments.
            </p>

            <Link
                href="/exclusive"
                className="group mt-10 inline-flex items-center gap-8 border border-white/30 px-8 py-5 text-[9px] uppercase tracking-[0.3em] transition hover:bg-white hover:text-black"
            >
                Explore exclusive

                <span className="transition-transform duration-500 group-hover:translate-x-2">
                →
                </span>
            </Link>
            </div>
        </section>

        {/* =========================================================
            BACK HOME
        ========================================================= */}
        <div className="pb-16 text-center">
            <Link
            href="/"
            className="text-[9px] uppercase tracking-[0.3em] text-white/25 transition hover:text-white"
            >
            ← Back to Luna
            </Link>
        </div>
        </main>
    );
}