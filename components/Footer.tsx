import Link from "next/link";

const socialLinks = [
    { label: "Instagram", href: "#" },
    { label: "TikTok", href: "#" },
    { label: "X", href: "#" },
    ];

    export default function Footer() {
    return (
        <footer className="border-t border-white/10 bg-[#0a0909] text-[#f5f0e9]">
        <div className="mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-12">

            {/* Main footer */}
            <div className="grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_0.7fr_0.7fr] lg:py-20">

            {/* Brand */}
            <div>
                <Link
                href="/"
                className="font-serif text-3xl tracking-[0.18em] transition-opacity hover:opacity-60"
                >
                LUNA
                </Link>

                <p className="mt-6 max-w-sm text-sm leading-7 text-white/40">
                A private world beyond the feed. Stories, editorials,
                exclusive collections and everything in between.
                </p>

                <Link
                href="/exclusive"
                className="group mt-8 inline-flex items-center gap-6 border-b border-white/25 pb-2 text-[9px] uppercase tracking-[0.3em] text-white/70 transition hover:text-white"
                >
                Enter the private world

                <span className="transition-transform duration-500 group-hover:translate-x-2">
                    →
                </span>
                </Link>
            </div>

            {/* Explore */}
            <div>
                <p className="mb-6 text-[9px] uppercase tracking-[0.4em] text-white/25">
                Explore
                </p>

                <div className="flex flex-col gap-4">
                <Link
                    href="/#about"
                    className="w-fit text-xs text-white/50 transition hover:text-white"
                >
                    About
                </Link>

                <Link
                    href="/exclusive"
                    className="w-fit text-xs text-white/50 transition hover:text-white"
                >
                    Exclusive
                </Link>

                <Link
                    href="/#gallery"
                    className="w-fit text-xs text-white/50 transition hover:text-white"
                >
                    Gallery
                </Link>

                <Link
                    href="/journal"
                    className="w-fit text-xs text-white/50 transition hover:text-white"
                >
                    Journal
                </Link>

                <Link
                    href="/contact"
                    className="w-fit text-xs text-white/50 transition hover:text-white"
                >
                    Contact
                </Link>
                </div>
            </div>

            {/* Connect */}
            <div>
                <p className="mb-6 text-[9px] uppercase tracking-[0.4em] text-white/25">
                Connect
                </p>

                <div className="flex flex-col gap-4">
                {socialLinks.map((social) => (
                    <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-fit text-xs text-white/50 transition hover:text-white"
                    >
                    {social.label}
                    </a>
                ))}

                <a
                    href="mailto:hello@lunavale.com"
                    className="mt-2 w-fit text-xs text-white/50 transition hover:text-white"
                >
                    Email
                </a>
                </div>
            </div>
            </div>

            {/* Bottom bar */}
            <div className="flex flex-col gap-5 border-t border-white/10 py-7 text-[8px] uppercase tracking-[0.25em] text-white/25 md:flex-row md:items-center md:justify-between">

            <p>
                © 2026 Luna Vale
            </p>

            <div className="flex flex-wrap gap-x-7 gap-y-3">
                <Link
                href="/privacy"
                className="transition hover:text-white/60"
                >
                Privacy
                </Link>

                <Link
                href="/terms"
                className="transition hover:text-white/60"
                >
                Terms
                </Link>

                <span>
                18+ where applicable
                </span>
            </div>

            <p>
                Independent creator
            </p>
            </div>
        </div>
        </footer>
    );
}