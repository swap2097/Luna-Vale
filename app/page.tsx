"use client";

import { useState } from "react";
import heroimg from "@/public/images/heroimg.jpg";
import { journalPosts } from "@/lib/journal";

const gallery = [
  {
    title: "After Hours",
    category: "Exclusive",
    image:
      "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1200&q=90",
  },
  {
    title: "The Weekend Edit",
    category: "Behind the scenes",
    image:
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1200&q=90",
  },
  {
    title: "Private Collection",
    category: "Members only",
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=90",
  },
  {
    title: "Late Checkouts",
    category: "Travel diary",
    image:
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=90",
  },
];



export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <main className="overflow-hidden bg-[#0a0909] text-[#f5f0e9]">
      
      {/* =========================================================
          HERO
      ========================================================= */}
      <section className="relative min-h-screen overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={heroimg.src}
            alt="Luna Vale"
            className="h-full w-full object-cover object-center"
          />

          <div className="absolute inset-0 bg-black/20" />

          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/30 to-transparent" />

          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0909] via-transparent to-black/20" />
        </div>

        <div className="relative z-10 flex min-h-screen items-end">
          <div className="mx-auto w-full max-w-[1500px] px-5 pb-14 sm:px-8 lg:px-12 lg:pb-20">
            <div className="max-w-5xl">
              <div className="mb-6 flex items-center gap-4">
                <span className="h-px w-10 bg-white/50" />

                <p className="luna-enter text-[9px] uppercase tracking-[0.5em] text-white/60">
                  Creator · Model · Storyteller
                </p>
              </div>

              <h1 className="luna-enter luna-enter-delay-1 font-serif text-[clamp(5rem,15vw,13rem)] leading-[0.72] tracking-[-0.055em]">
                Luna
                <br />
                <span className="pl-[8vw]">Vale</span>
              </h1>

              <div className="mt-12 flex flex-col gap-6 sm:flex-row sm:items-center">
                <a
                  href="#exclusive"
                  className="group inline-flex w-fit items-center gap-10 bg-[#f5f0e9] px-7 py-4 text-[10px] uppercase tracking-[0.3em] text-black transition duration-500 hover:bg-white"
                >
                  Enter my world

                  <span className="text-base transition-transform duration-500 group-hover:translate-x-2">
                    →
                  </span>
                </a>

                <span className="text-[10px] uppercase tracking-[0.25em] text-white/50">
                  New collection · 2026
                </span>
              </div>
            </div>

            <div className="mt-16 hidden items-center justify-between lg:flex">
              <p className="max-w-xs text-[10px] uppercase leading-6 tracking-[0.2em] text-white/35">
                A private space for everything beyond the public feed.
              </p>

              <div className="flex items-center gap-4 text-[9px] uppercase tracking-[0.3em] text-white/40">
                Scroll
                <span className="h-px w-16 bg-white/20" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          MARQUEE
      ========================================================= */}
      <div className="border-y border-white/10 py-5">
        <div className="whitespace-nowrap">
          <div className="flex items-center justify-center gap-8 text-[9px] uppercase tracking-[0.4em] text-white/35">
            <span>Private stories</span>
            <span>✦</span>
            <span>Behind the scenes</span>
            <span>✦</span>
            <span>Exclusive drops</span>
            <span>✦</span>
            <span>Personal access</span>
            <span>✦</span>
          </div>
        </div>
      </div>

      {/* =========================================================
          ABOUT
      ========================================================= */}
      <section
        id="about"
        className="mx-auto max-w-[1500px] px-5 py-28 sm:px-8 lg:px-12 lg:py-44"
      >
        <div className="grid gap-16 lg:grid-cols-[0.85fr_1.15fr] lg:gap-24">
          <div>
            <p className="mb-7 text-[9px] uppercase tracking-[0.45em] text-white/35">
              01 / About Luna
            </p>

            <h2 className="font-serif text-6xl leading-[0.9] tracking-tight sm:text-7xl lg:text-8xl">
              Beyond
              <br />
              the feed.
            </h2>
          </div>

          <div className="max-w-2xl lg:pt-20">
            <p className="font-serif text-3xl leading-tight text-white/85 sm:text-4xl">
              There is more to me than what fits inside a post.
            </p>

            <p className="mt-8 text-sm leading-8 text-white/45">
              Welcome to my private corner of the internet. Here you shall
              find the photographs, stories, travels, thoughts and
              behind-the-scenes moments that do not always make it onto
              social media.
            </p>

            <div className="mt-12 grid grid-cols-3 border-y border-white/10 py-7">
              <div>
                <p className="font-serif text-3xl">24k</p>
                <p className="mt-2 text-[8px] uppercase tracking-[0.25em] text-white/30">
                  Community
                </p>
              </div>

              <div>
                <p className="font-serif text-3xl">120+</p>
                <p className="mt-2 text-[8px] uppercase tracking-[0.25em] text-white/30">
                  Collections
                </p>
              </div>

              <div>
                <p className="font-serif text-3xl">12</p>
                <p className="mt-2 text-[8px] uppercase tracking-[0.25em] text-white/30">
                  Cities
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          FEATURE IMAGE
      ========================================================= */}
      <section className="px-4 sm:px-8 lg:px-12">
        <div className="group relative mx-auto max-w-[1500px] overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?auto=format&fit=crop&w=2000&q=90"
            alt="Luna Vale editorial"
            className="h-[65vh] w-full object-cover transition duration-[1400ms] group-hover:scale-[1.03] sm:h-[75vh]"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

          <div className="absolute bottom-8 left-6 sm:bottom-12 sm:left-12">
            <p className="mb-3 text-[9px] uppercase tracking-[0.4em] text-white/50">
              Latest editorial
            </p>

            <p className="font-serif text-4xl sm:text-6xl">
              Somewhere between
              <br />
              here and everywhere.
            </p>
          </div>
        </div>
      </section>

      {/* =========================================================
          EXCLUSIVE OFFER
      ========================================================= */}
      <section
        id="exclusive"
        className="mx-auto max-w-[1500px] px-5 py-28 sm:px-8 lg:px-12 lg:py-44"
      >
        <div className="grid overflow-hidden border border-white/10 lg:grid-cols-2">
          <div className="relative min-h-[550px]">
            <img
              src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=90"
              alt="Exclusive Luna Vale collection"
              className="absolute inset-0 h-full w-full object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

            <div className="absolute bottom-7 left-7 sm:bottom-10 sm:left-10">
              <span className="border border-white/30 bg-black/20 px-4 py-2 text-[8px] uppercase tracking-[0.3em] backdrop-blur-sm">
                Private collection
              </span>
            </div>
          </div>

          <div className="flex flex-col justify-center bg-[#11100f] p-8 sm:p-12 lg:p-20">
            <p className="text-[9px] uppercase tracking-[0.45em] text-white/35">
              02 / Exclusive
            </p>

            <h2 className="mt-7 font-serif text-6xl leading-[0.88] sm:text-7xl lg:text-8xl">
              Come a
              <br />
              little closer.
            </h2>

            <p className="mt-8 max-w-md text-sm leading-8 text-white/45">
              Get closer to the person behind the feed. Discover private
              collections, exclusive drops, personal updates and
              behind-the-scenes moments.
            </p>

            <ul className="mt-10 space-y-4 border-y border-white/10 py-7">
              {[
                "Exclusive photo collections",
                "Private updates & stories",
                "Behind-the-scenes content",
                "First access to new drops",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-4 text-xs text-white/60"
                >
                  <span className="text-white/30">✦</span>
                  {item}
                </li>
              ))}
            </ul>

            <a
              href="/contact"
              className="group mt-10 flex w-fit items-center gap-10 bg-[#f5f0e9] px-7 py-4 text-[10px] uppercase tracking-[0.28em] text-black transition hover:bg-white"
            >
              Request private access

              <span className="text-base transition-transform duration-500 group-hover:translate-x-2">
                →
              </span>
            </a>

            <p className="mt-5 text-[8px] uppercase tracking-[0.25em] text-white/25">
              Replace this CTA with the creators subscription platform.
            </p>
          </div>
        </div>
      </section>

      {/* =========================================================
          GALLERY
      ========================================================= */}
      <section
        id="gallery"
        className="mx-auto max-w-[1500px] px-5 py-28 sm:px-8 lg:px-12 lg:py-44"
      >
        <div className="mb-16 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="mb-7 text-[9px] uppercase tracking-[0.45em] text-white/35">
              03 / Selected work
            </p>

            <h2 className="font-serif text-6xl leading-[0.9] sm:text-7xl lg:text-8xl">
              The
              <br />
              collection.
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-7 text-white/40">
            A selection from the world of Luna. Editorials, travels,
            private moments and everything in between.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {gallery.map((item, index) => (
            <article
              key={item.title}
              className={`group relative overflow-hidden ${
                index === 1 ? "sm:mt-24" : ""
              }`}
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover transition duration-[1000ms] group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-black/0 transition duration-700 group-hover:bg-black/25" />

                <div className="absolute left-5 top-5">
                  <span className="text-[9px] uppercase tracking-[0.3em] text-white/60">
                    0{index + 1}
                  </span>
                </div>

                <div className="absolute bottom-0 left-0 right-0 translate-y-2 p-6 opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100 sm:p-8">
                  <p className="text-[8px] uppercase tracking-[0.3em] text-white/60">
                    {item.category}
                  </p>

                  <h3 className="mt-2 font-serif text-3xl">
                    {item.title}
                  </h3>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* =========================================================
          QUOTE
      ========================================================= */}
      <section className="border-y border-white/10 px-5 py-28 sm:px-8 lg:px-12 lg:py-48">
        <div className="mx-auto max-w-5xl text-center">
          <p className="font-serif text-4xl leading-[1.05] tracking-tight sm:text-5xl lg:text-7xl">
            The most interesting parts of life rarely make it into the
            first picture.
          </p>

          <div className="mx-auto mt-10 h-px w-12 bg-white/30" />

          <p className="mt-6 text-[9px] uppercase tracking-[0.4em] text-white/30">
            Luna Vale
          </p>
        </div>
      </section>

      {/* =========================================================
          JOURNAL
      ========================================================= */}
      <section
        id="journal"
        className="mx-auto max-w-[1500px] px-5 py-28 sm:px-8 lg:px-12 lg:py-44"
      >
        <div className="mb-14">
          <p className="mb-7 text-[9px] uppercase tracking-[0.45em] text-white/35">
            04 / Journal
          </p>

          <h2 className="font-serif text-6xl leading-[0.9] sm:text-7xl lg:text-8xl">
            Notes from
            <br />
            the road.
          </h2>
        </div>

        <div className="divide-y divide-white/10 border-y border-white/10">
          {journalPosts.slice(0, 3).map((item) => (
            <a
              href={`/journal/${item.slug}`}
              key={item.title}
              className="group grid gap-5 py-8 transition md:grid-cols-[140px_1fr_40px] md:items-center"
            >
              <span className="text-[9px] uppercase tracking-[0.3em] text-white/25">
                {item.date}
              </span>

              <h3 className="max-w-3xl font-serif text-2xl text-white/80 transition duration-500 group-hover:translate-x-3 group-hover:text-white sm:text-3xl">
                {item.title}
              </h3>

              <span className="text-xl text-white/30 transition duration-500 group-hover:translate-x-2 group-hover:text-white">
                →
              </span>
            </a>
          ))}
        </div>
      </section>

      {/* =========================================================
          NEWSLETTER
      ========================================================= */}
      <section className="bg-[#e8e1d8] px-5 py-24 text-[#0a0909] sm:px-8 lg:px-12 lg:py-32">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-[9px] uppercase tracking-[0.45em] text-black/40">
            Stay closer
          </p>

          <h2 className="mt-6 font-serif text-5xl leading-none sm:text-6xl lg:text-7xl">
            Do not miss
            <br />
            the next chapter.
          </h2>

          <p className="mx-auto mt-7 max-w-lg text-sm leading-7 text-black/50">
            New drops, private stories and occasional notes from Luna.
            No noise. Just the good stuff.
          </p>

          <form className="mx-auto mt-10 flex max-w-xl flex-col gap-2 sm:flex-row">
            <input
              type="email"
              placeholder="Your email address"
              className="min-h-[54px] flex-1 border border-black/20 bg-transparent px-5 text-sm outline-none placeholder:text-black/30 focus:border-black"
            />

            <button
              type="submit"
              className="min-h-[54px] bg-[#0a0909] px-7 text-[10px] uppercase tracking-[0.25em] text-white transition hover:bg-black/80"
            >
              Join the list
            </button>
          </form>
        </div>
      </section>

      {/* =========================================================
          CONTACT / CTA
      ========================================================= */}
      <section
        id="contact"
        className="mx-auto max-w-[1500px] px-5 py-28 sm:px-8 lg:px-12 lg:py-44"
      >
        <div className="grid gap-16 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <div>
            <p className="mb-7 text-[9px] uppercase tracking-[0.45em] text-white/35">
              05 / Contact
            </p>

            <h2 className="font-serif text-[clamp(5rem,11vw,10rem)] leading-[0.75] tracking-[-0.04em]">
              Let's
              <br />
              talk.
            </h2>
          </div>

          <div>
            <p className="max-w-md text-lg leading-8 text-white/55">
              For brand collaborations, campaigns, bookings, creative
              projects and everything in between.
            </p>

            <a
              href="mailto:hello@lunavale.com"
              className="group mt-8 inline-flex items-center gap-5 border-b border-white/30 pb-3 text-sm"
            >
              hello@lunavale.com

              <span className="transition-transform duration-500 group-hover:translate-x-2">
                →
              </span>
            </a>

            <div className="mt-12 flex flex-wrap gap-x-8 gap-y-4">
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs uppercase tracking-[0.2em] text-white/50 transition hover:text-white"
              >
                Instagram
              </a>

              <a
                href="https://www.tiktok.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs uppercase tracking-[0.2em] text-white/50 transition hover:text-white"
              >
                TikTok
              </a>

              <a
                href="https://x.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs uppercase tracking-[0.2em] text-white/50 transition hover:text-white"
              >
                X
              </a>
            </div>
          </div>
        </div>
      </section>

    </main>
  );
}