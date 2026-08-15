import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { journalPosts, getJournalPost } from "@/lib/journal";

export function generateStaticParams() {
    return journalPosts.map((post) => ({
        slug: post.slug,
    }));
}

export default async function JournalPostPage({
params,
}: {
params: Promise<{ slug: string }>;
}) {
const { slug } = await params;

const post = getJournalPost(slug);

if (!post) {
    notFound();
}

    return (
        <main className="min-h-screen bg-[#0a0909] text-[#f5f0e9]">
        {/* =========================================================
            ARTICLE HEADER
        ========================================================= */}
        <section className="mx-auto max-w-[1200px] px-5 pb-20 pt-36 sm:px-8 lg:px-12 lg:pb-28 lg:pt-48">
            <div className="max-w-4xl">
            <Link
                href="/journal"
                className="inline-flex items-center gap-4 text-[9px] uppercase tracking-[0.3em] text-white/30 transition hover:text-white"
            >
                <span>←</span>
                Back to journal
            </Link>

            <div className="mt-14 flex flex-wrap items-center gap-4 text-[9px] uppercase tracking-[0.35em] text-white/35">
                <span>{post.category}</span>

                <span className="h-px w-8 bg-white/20" />

                <span>{post.date}</span>
            </div>

            <h1 className="mt-7 font-serif text-[clamp(4rem,9vw,8rem)] leading-[0.82] tracking-[-0.04em]">
                {post.title}
            </h1>

            <p className="mt-8 max-w-2xl text-lg leading-8 text-white/45">
                {post.excerpt}
            </p>
            </div>
        </section>

        {/* =========================================================
            HERO IMAGE
        ========================================================= */}
        <section className="px-4 sm:px-8 lg:px-12">
            <div className="relative mx-auto max-w-[1500px] overflow-hidden">
            <div className="relative aspect-[16/10] min-h-[450px]">
                <Image
                src={post.image}
                alt={post.title}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 1500px"
                className="object-cover"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
            </div>
            </div>
        </section>

        {/* =========================================================
            ARTICLE
        ========================================================= */}
        <article className="mx-auto max-w-[850px] px-5 py-24 sm:px-8 lg:py-32">
            <div className="space-y-8">
            {post.content.map((paragraph, index) => (
                <p
                key={index}
                className={`text-[17px] leading-[2] text-white/65 sm:text-lg ${
                    index === 0
                    ? "first-letter:font-serif first-letter:text-6xl first-letter:leading-[0.8] first-letter:text-white"
                    : ""
                }`}
                >
                {paragraph}
                </p>
            ))}
            </div>

            <div className="my-20 h-px bg-white/10" />

            <div className="flex flex-col justify-between gap-8 sm:flex-row sm:items-center">
            <div>
                <p className="text-[8px] uppercase tracking-[0.35em] text-white/25">
                Written by
                </p>

                <p className="mt-2 font-serif text-2xl">
                Luna Vale
                </p>
            </div>

            <div className="flex gap-6">
                <a
                href="#"
                className="text-[9px] uppercase tracking-[0.25em] text-white/35 transition hover:text-white"
                >
                Instagram
                </a>

                <a
                href="#"
                className="text-[9px] uppercase tracking-[0.25em] text-white/35 transition hover:text-white"
                >
                X
                </a>
            </div>
            </div>
        </article>

        {/* =========================================================
            PRIVATE CONTENT CTA
        ========================================================= */}
        <section className="border-y border-white/10 bg-[#11100f] px-5 py-28 sm:px-8 lg:py-40">
            <div className="mx-auto max-w-4xl text-center">
            <p className="text-[9px] uppercase tracking-[0.45em] text-white/30">
                Want to see more?
            </p>

            <h2 className="mt-7 font-serif text-5xl leading-[0.9] sm:text-6xl lg:text-8xl">
                Some things
                <br />
                stay private.
            </h2>

            <p className="mx-auto mt-8 max-w-lg text-sm leading-7 text-white/40">
                Explore exclusive collections, behind-the-scenes moments
                and personal updates beyond the public feed.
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
            JOURNAL NAVIGATION
        ========================================================= */}
        <section className="mx-auto max-w-[1200px] px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
            <div className="flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
            <Link
                href="/journal"
                className="text-[9px] uppercase tracking-[0.3em] text-white/30 transition hover:text-white"
            >
                ← All stories
            </Link>

            <Link
                href="/contact"
                className="group flex items-center gap-5 text-[9px] uppercase tracking-[0.3em] text-white/40 transition hover:text-white"
            >
                Work with Luna

                <span className="transition-transform duration-500 group-hover:translate-x-2">
                →
                </span>
            </Link>
            </div>
        </section>
        </main>
    );
}