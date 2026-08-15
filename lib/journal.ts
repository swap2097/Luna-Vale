export type JournalPost = {
    slug: string;
    date: string;
    category: string;
    title: string;
    excerpt: string;
    image: string;
    content: string[];
    };

    export const journalPosts: JournalPost[] = [
    {
        slug: "what-happens-when-you-disappear",
        date: "08.08.26",
        category: "Personal",
        title: "What happens when you disappear from the feed?",
        excerpt:
        "A little distance from the algorithm, a little more time for the things that actually matter.",
        image:
        "/images/journal-01.jpg",
        content: [
        "For a while, everything felt like it needed to be shared. A photograph, a morning coffee, a hotel room, a thought that probably didn't need to become a caption.",
        "Then I decided to disappear for a little while.",
        "Not completely. I still took photographs. I still travelled. I still made things. I just stopped asking whether every moment deserved an audience.",
        "Something strange happened. Life became quieter, but somehow much fuller.",
        "There is something liberating about experiencing a moment without immediately wondering how it will look on a screen.",
        "Maybe the feed is useful. Maybe it is even part of the job. But it doesn't have to be the whole world.",
        ],
    },

    {
        slug: "three-cities-one-suitcase",
        date: "31.07.26",
        category: "Travel",
        title: "Three cities, one suitcase, no itinerary.",
        excerpt:
        "Some of my favorite memories started with absolutely no idea where the day was going.",
        image:
        "/images/journal-02.jpg",
        content: [
        "There is a particular kind of freedom that comes from packing one suitcase and refusing to make a plan.",
        "Three cities. One small bag. A camera. No carefully constructed itinerary.",
        "The first day was chaotic. The second was better. By the third, I had completely forgotten what I was supposed to be doing.",
        "I found small cafés, quiet streets and places I would never have discovered if every hour had been planned in advance.",
        "Sometimes getting lost is just another way of finding something.",
        ],
    },

    {
        slug: "making-ordinary-days-cinematic",
        date: "17.07.26",
        category: "Behind the scenes",
        title: "Making ordinary days feel cinematic.",
        excerpt:
        "The camera comes out for the big moments, but sometimes the quiet ones deserve it more.",
        image:
        "/images/journal-03.jpg",
        content: [
        "Not every photograph needs a spectacular location.",
        "Some of my favorite images come from completely ordinary afternoons when the light happens to fall across a room in exactly the right way.",
        "The trick is slowing down enough to notice.",
        "A good photograph doesn't always need a story. Sometimes it just needs a feeling.",
        "That is what I keep looking for when I create.",
        ],
    },

    {
        slug: "building-a-world-beyond-social-media",
        date: "02.07.26",
        category: "Creator life",
        title: "Building a world beyond social media.",
        excerpt:
        "Why having a space of your own changes the relationship between a creator and their audience.",
        image:
        "/images/journal-04.jpg",
        content: [
        "Social media is incredible at creating connection, but it is also incredibly fast.",
        "A post appears. People react. The feed moves on.",
        "I wanted somewhere slower.",
        "A place where stories could live a little longer and where people could explore beyond a single photograph or thirty-second video.",
        "Having your own space changes the relationship with your audience. It feels less like broadcasting and more like inviting someone inside.",
        "This journal is one small part of that idea.",
        ],
    },

    {
        slug: "a-weekend-i-wasnt-supposed-to-remember",
        date: "21.06.26",
        category: "Travel",
        title: "A weekend I wasn't supposed to remember.",
        excerpt:
        "No schedule, no plans, and somehow one of the best weekends of the year.",
        image:
        "/images/journal-05.jpg",
        content: [
        "There was nothing particularly special about the plan because there wasn't really a plan.",
        "A last-minute invitation. A small bag. A train ticket.",
        "The kind of weekend that probably would have disappeared into memory if I hadn't taken a few photographs.",
        "Maybe that is why I like creating.",
        "It gives ordinary moments somewhere to stay.",
        ],
    },

    {
        slug: "the-things-i-dont-post",
        date: "09.06.26",
        category: "Personal",
        title: "The things I don't post.",
        excerpt:
        "Not everything needs an audience. Some moments are better when they stay personal.",
        image:
        "/images/journal-06.jpg",
        content: [
        "There are photographs sitting on my phone that will probably never become posts.",
        "Not because they aren't good enough.",
        "Some are simply too personal. Others belong to a particular moment that doesn't need an explanation.",
        "I think keeping a few things private is healthy.",
        "The internet can have the highlights. We can keep a few chapters for ourselves.",
        ],
    },
    ];

    export function getJournalPost(slug: string) {
    return journalPosts.find((post) => post.slug === slug);
}