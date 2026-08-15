import Link from "next/link";
import { journalPosts } from "@/lib/journal";


const categories = [
"All",
"Personal",
"Travel",
"Behind the scenes",
"Creator life",
];

export default function JournalPage() {
    return (
        <main className="min-h-screen bg-[#0a0909] text-[#f5f0e9]">
        {/* =========================================================
            JOURNAL HERO
        ========================================================= */}
        <section className="mx-auto max-w-[1500px] px-5 pb-24 pt-36 sm:px-8 lg:px-12 lg:pb-32 lg:pt-48">
            <div className="max-w-5xl">
            <p className="text-[9px] uppercase tracking-[0.45em] text-white/35">
                Luna Vale / Journal
            </p>

            <h1 className="mt-8 font-serif text-[clamp(5rem,12vw,11rem)] leading-[0.75] tracking-[-0.045em]">
                Notes
                <br />
                from life.
            </h1>

            <p className="mt-10 max-w-xl text-sm leading-8 text-white/45">
                Stories, thoughts, travels and everything that happens
                between the photographs.
            </p>
            </div>
        </section>

        {/* =========================================================
            FEATURED STORY
        ========================================================= */}
        <section className="px-4 sm:px-8 lg:px-12">
            <article className="group relative mx-auto max-w-[1500px] overflow-hidden">
            <div className="relative aspect-[16/9] min-h-[500px]">
                <img
                src={journalPosts[0].image}
                alt={journalPosts[0].title}
                className="h-full w-full object-cover transition duration-[1200ms] group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                <div className="absolute bottom-0 left-0 right-0 p-7 sm:p-12 lg:p-16">
                <div className="flex flex-wrap items-center gap-4 text-[9px] uppercase tracking-[0.3em] text-white/50">
                    <span>{journalPosts[0].category}</span>

                    <span className="h-px w-8 bg-white/30" />

                    <span>{journalPosts[0].date}</span>
                </div>

                <h2 className="mt-5 max-w-4xl font-serif text-4xl leading-[0.95] sm:text-6xl lg:text-7xl">
                    {journalPosts[0].title}
                </h2>

                <p className="mt-6 max-w-xl text-sm leading-7 text-white/55">
                    {journalPosts[0].excerpt}
                </p>

                <Link
                    href={`/journal/${journalPosts[0].slug}`}
                    className="group/link mt-8 inline-flex items-center gap-7 border-b border-white/30 pb-2 text-[9px] uppercase tracking-[0.3em]"
                    >
                    Read story

                    <span className="transition-transform duration-500 group-hover/link:translate-x-2">
                        →
                    </span>
                </Link>
                </div>
            </div>
            </article>
        </section>

        {/* =========================================================
            CATEGORY NAVIGATION
        ========================================================= */}
        <section className="mx-auto max-w-[1500px] px-5 pt-24 sm:px-8 lg:px-12 lg:pt-32">
            <div className="flex flex-wrap gap-3 border-b border-white/10 pb-8">
            {categories.map((category, index) => (
                <button
                key={category}
                type="button"
                className={`border px-5 py-3 text-[9px] uppercase tracking-[0.25em] transition ${
                    index === 0
                    ? "border-white bg-white text-black"
                    : "border-white/15 text-white/45 hover:border-white/40 hover:text-white"
                }`}
                >
                {category}
                </button>
            ))}
            </div>
        </section>

        {/* =========================================================
            JOURNAL GRID
        ========================================================= */}
        <section className="mx-auto max-w-[1500px] px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
            <div className="grid gap-x-6 gap-y-16 md:grid-cols-2 lg:grid-cols-3">
            {journalPosts.slice(1).map((post) => (
                <article key={post.slug} className="group">
                    <Link href={`/journal/${post.slug}`}>
                    <div className="relative aspect-[4/5] overflow-hidden">
                        <img
                        src={post.image}
                        alt={post.title}
                        className="h-full w-full object-cover transition duration-[1000ms] group-hover:scale-105"
                        />

                        <div className="absolute inset-0 bg-black/0 transition duration-500 group-hover:bg-black/20" />

                        <div className="absolute left-5 top-5">
                        <span className="bg-black/30 px-3 py-2 text-[8px] uppercase tracking-[0.25em] backdrop-blur-sm">
                            {post.category}
                        </span>
                        </div>
                    </div>

                    <div className="mt-6">
                        <div className="flex items-center gap-3 text-[8px] uppercase tracking-[0.3em] text-white/30">
                        <span>{post.date}</span>

                        <span className="h-px w-5 bg-white/20" />
                        </div>

                        <h2 className="mt-4 font-serif text-3xl leading-tight text-white/85 transition duration-500 group-hover:text-white">
                        {post.title}
                        </h2>

                        <p className="mt-4 text-sm leading-7 text-white/40">
                        {post.excerpt}
                        </p>

                        <div className="mt-6 flex items-center gap-5 text-[9px] uppercase tracking-[0.3em] text-white/50">
                        Read story

                        <span className="transition-transform duration-500 group-hover:translate-x-2">
                            →
                        </span>
                        </div>
                    </div>
                    </Link>
                </article>
                ))}
            </div>
        </section>

        {/* =========================================================
            PRIVATE CONTENT CTA
        ========================================================= */}
        <section className="border-y border-white/10 bg-[#11100f] px-5 py-28 sm:px-8 lg:px-12 lg:py-40">
            <div className="mx-auto max-w-4xl text-center">
            <p className="text-[9px] uppercase tracking-[0.45em] text-white/30">
                Want more?
            </p>

            <h2 className="mt-7 font-serif text-5xl leading-[0.9] sm:text-6xl lg:text-8xl">
                Some stories
                <br />
                stay private.
            </h2>

            <p className="mx-auto mt-8 max-w-lg text-sm leading-7 text-white/40">
                Explore private collections, behind-the-scenes moments and
                exclusive updates beyond the public feed.
            </p>

            <Link
                href="/exclusive"
                className="group mt-10 inline-flex items-center gap-8 bg-[#f5f0e9] px-8 py-5 text-[9px] uppercase tracking-[0.3em] text-black transition hover:bg-white"
            >
                Explore exclusive

                <span className="text-base transition-transform duration-500 group-hover:translate-x-2">
                →
                </span>
            </Link>
            </div>
        </section>

        {/* =========================================================
            BACK HOME
        ========================================================= */}
        <section className="px-5 py-16 text-center sm:px-8">
            <Link
            href="/"
            className="text-[9px] uppercase tracking-[0.3em] text-white/30 transition hover:text-white"
            >
            ← Back to Luna
            </Link>
        </section>
        </main>
    );
}