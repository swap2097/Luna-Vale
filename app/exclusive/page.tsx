import Image from "next/image";
import Link from "next/link";

const collections = [
    {
        number: "01",
        title: "After Hours",
        description:
        "A cinematic editorial collection exploring the quieter side of Luna.",
        count: "12 entries",
        image: "/images/exclusive-01.jpg",
    },
    {
        number: "02",
        title: "Private Diary",
        description:
        "Personal stories, travels and moments that never make the public feed.",
        count: "18 entries",
        image: "/images/exclusive-02.jpg",
    },
    {
        number: "03",
        title: "Weekend Edit",
        description:
        "Behind-the-scenes moments from shoots, travels and everyday life.",
        count: "24 entries",
        image: "/images/exclusive-03.jpg",
    },
    ];

    export default function ExclusivePage() {
    return (
        <main className="min-h-screen bg-[#0a0909] text-[#f5f0e9]">
        <section className="mx-auto max-w-[1500px] px-5 pb-24 pt-36 sm:px-8 lg:px-12 lg:pb-40 lg:pt-48">
            <div className="max-w-4xl">
            <p className="text-[9px] uppercase tracking-[0.45em] text-white/35">
                Luna Vale / Private
            </p>

            <h1 className="mt-8 font-serif text-7xl leading-[0.82] tracking-tight sm:text-8xl lg:text-[10rem]">
                Come a
                <br />
                little closer.
            </h1>

            <p className="mt-10 max-w-xl text-sm leading-8 text-white/45">
                A private collection of stories, editorials and
                behind-the-scenes moments from the world of Luna Vale.
            </p>
            </div>

            <div className="mt-24 divide-y divide-white/10 border-y border-white/10">
            {collections.map((collection) => (
                <article
                key={collection.number}
                className="grid gap-8 py-12 lg:grid-cols-[80px_1fr_1fr] lg:items-center"
                >
                <span className="text-[10px] tracking-[0.3em] text-white/25">
                    {collection.number}
                </span>

                <div>
                    <h2 className="font-serif text-5xl">
                    {collection.title}
                    </h2>

                    <p className="mt-4 max-w-md text-sm leading-7 text-white/40">
                    {collection.description}
                    </p>

                    <p className="mt-6 text-[9px] uppercase tracking-[0.3em] text-white/25">
                    {collection.count}
                    </p>
                </div>

                <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                    src={collection.image}
                    alt={collection.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition duration-700 hover:scale-105"
                    />
                </div>
                </article>
            ))}
            </div>

            <div className="mt-20 text-center">
            <p className="text-[9px] uppercase tracking-[0.4em] text-white/30">
                Want the full experience?
            </p>

            <a
                href="#"
                className="mt-7 inline-flex items-center gap-8 bg-[#f5f0e9] px-8 py-5 text-[10px] uppercase tracking-[0.3em] text-black transition hover:bg-white"
            >
                Visit private page
                <span>→</span>
            </a>
            </div>

            <div className="mt-20 text-center">
            <Link
                href="/"
                className="text-[9px] uppercase tracking-[0.3em] text-white/30 hover:text-white"
            >
                ← Back home
            </Link>
            </div>
        </section>
        </main>
    );
}