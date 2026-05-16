/**
 * ────────────────────────────────────────────────────────────────────────────
 *  AMIGOS PROJECT — WEBSITE CONTENT
 * ────────────────────────────────────────────────────────────────────────────
 *
 *  This single file contains EVERY piece of editable text and image path on
 *  the website. To update copy, just open this file, change the text inside
 *  the quotes, save, and re-build the site (see DEPLOY.md).
 *
 *  Tips:
 *   • Keep the punctuation (commas, brackets, quotes) exactly where it is.
 *   • To start a new paragraph, add a new "string in quotes," to a paragraphs
 *     array.
 *   • Image paths start with "/images/..." and refer to files inside the
 *     public/images/ folder.
 * ────────────────────────────────────────────────────────────────────────────
 */

export const site = {
  brand: {
    name: "Amigos",
    fullName: "The Amigos Project",
    tagline: "One world, Many friends",
    logo: "/images/logo.svg",
  },

  nav: [
    { label: "About us", href: "/#about" },
    { label: "Our work", href: "/#our-work" },
    { label: "Our Team", href: "/#our-team" },
    { label: "Our Mission", href: "/#our-mission" },
    { label: "Contact us", href: "/contact/" },
    { label: "Gallery", href: "/gallery/" },
  ],

  hero: {
    headline: ["One world,", "Many friends"],
    ctaLabel: "Get Involved",
    ctaHref: "/contact/",
  },

  about: {
    eyebrow: "About us",
    title: "About us",
    paragraphs: [
      "Amigos is an online learning initiative connecting 10-12-year-old students from Uganda and the Netherlands. Through regular interactive activities aligned with both countries' curricula, we help children explore global topics, break stereotypes early, and build lifelong friendships across continents.",
      "Our goal is to bridge the geographical and cultural gaps, encouraging dialogue, and promoting a sense of global community and fostering a cross-cultural understanding and friendship among kids in schools from Uganda and the Netherlands through an online platform.",
    ],
    foundingStory: {
      title: "Founding Story",
      intro:
        "The Amigos Project was born from a shared vision: to create meaningful intercultural experiences for children while supporting sustainable initiatives in Africa. Here, our founders share the experiences and inspirations that sparked this journey.",
      stories: [
        {
          name: "Ahu",
          text: "In April 2023, I embarked on a long-awaited journey to Africa, inspired by its people, culture, and mindset. While fundraising for an orphanage, I realized there had to be a more sustainable way to support meaningful projects. This sparked the idea of creating a program that allows children to learn about other cultures early on, fostering mutual understanding while generating resources for volunteer initiatives. The Amigos Project was born from this vision.",
        },
        {
          name: "Afra",
          text: "During my 2023 trip to Tanzania, I saw firsthand the need for more sustainable support for orphanages and opportunities to teach younger generations about diversity and inclusion. I envisioned a project that not only provides ongoing resources but also educates children about different cultures, fostering empathy and global awareness. The Amigos Project aims to bridge gaps between African and European countries, helping students develop inclusive mindsets from an early age.",
        },
      ],
      image: "/images/founding-story.png",
      imageAlt: "Children embracing during a visit in Africa",
    },
  },

  work: {
    eyebrow: "Our work",
    title: "How do we do this?",
    body: "In an increasingly interconnected world, it's crucial for children to develop a global perspective early on. This program provides them with the opportunity to understand, appreciate, and respect diverse cultures, preparing them for a future where collaboration and cultural competence are essential skills. Children often develop stereotypes based on limited exposure. This program aims to break down these stereotypes by allowing kids to interact with peers from different backgrounds, challenging preconceived notions and fostering a more inclusive mindset. Connecting with peers from a different part of the world helps children develop social and emotional skills. They learn to navigate differences, express themselves effectively, and build relationships, contributing to their overall well-being.",
    vision: {
      title: "Our vision",
      points: [
        "A world where children grow up connected",
        "A classroom without borders",
        "A platform that grows across regions",
      ],
    },
    goal: {
      title: "Our goal",
      points: [
        "Breaking stereotypes before they form through meaningful friendships across continents",
        "Building empathy and global awareness",
        "Supporting educational initiatives in Uganda and the Netherlands",
      ],
    },
  },

  team: {
    eyebrow: "Our Team",
    title: "Meet the team",
    founders: [
      {
        name: "Afra",
        role: "Founder",
        photo: "/images/team/afra.jpeg",
      },
      {
        name: "Adile",
        role: "Founder",
        photo: "/images/team/adile.jpeg",
      },
    ],
    coordinators: [
      {
        name: "Sofia",
        role: "Project Coordinator, LinkedIn",
        photo: "/images/team/sofia.jpg",
      },
      {
        name: "Daniela",
        role: "Project Coordinator, Instagram",
        photo: "/images/team/daniela.jpeg",
      },
      {
        name: "Nancy",
        role: "Project Coordinator",
        photo: "/images/team/nancy.jpeg",
      },
      {
        name: "Afia",
        role: "Project Coordinator",
        photo: "/images/team/afia.jpg",
      },
      {
        name: "Ellen",
        role: "Project Coordinator, TikTok",
        photo: "/images/team/ellen.jpeg",
      },
      {
        name: "Elif",
        role: "Project Coordinator",
        photo: "/images/team/elif.jpeg",
      },
      {
        name: "Debo",
        role: "Project Coordinator",
        photo: "/images/team/debo.jpeg",
      },
      {
        name: "Vlada",
        role: "Project Coordinator",
        photo: "/images/team/vlada.svg",
      },
    ],
  },

  mission: {
    eyebrow: "Our Mission",
    title: "Support our Mission",
    paragraphs: [
      "Your support helps us create meaningful connections between students in Uganda and the Netherlands. By supporting the Amigos Project through funding, expertise, or collaboration, you help children learn from one another, challenge stereotypes, and grow into open-minded global citizens.",
      "Your contribution enables us to develop inclusive educational activities and expand access to intercultural learning opportunities. Together, we can build bridges across cultures and invest in a more connected future.",
    ],
    ctaLabel: "Get Involved",
    ctaHref: "/contact/",
  },

  contact: {
    eyebrow: "Contact us",
    title: "Contact us",
    intro:
      "Your interest and support help us grow and create meaningful intercultural learning experiences for children. Whether you are reaching out with an idea, a collaboration, or support, we would love to hear from you.",
    form: {
      audienceLabel: "I am reaching out as:",
      audienceOptions: [
        "Individual",
        "Organisation/Foundation",
        "School or educational Institution",
        "Company",
        "Other",
      ],
      messageLabel:
        "Please tell us about your query, and we will direct you to the correct member of our Team",
      submitLabel: "Send message",
      successTitle: "Thank you!",
      successBody:
        "Your message has been sent. A member of our team will be in touch soon.",
      errorTitle: "Something went wrong",
      errorBody:
        "We couldn't send your message. Please try again, or email us directly at amigos@timetohelp.nl.",
    },
    direct: {
      title: "Prefer to reach out directly?",
      subtitle: "Contact details",
      channels: [
        {
          kind: "email",
          label: "Email",
          value: "amigos@timetohelp.nl",
          href: "mailto:amigos@timetohelp.nl",
        },
        {
          kind: "linkedin",
          label: "LinkedIn",
          value: "company/amigos-project",
          href: "https://www.linkedin.com/company/amigos-project/posts/?feedView=all",
        },
        {
          kind: "instagram",
          label: "Instagram",
          value: "amigos_project.co",
          href: "https://www.instagram.com/amigos_project.co",
        },
        {
          kind: "tiktok",
          label: "TikTok",
          value: "@amigosproject",
          href: "https://www.tiktok.com/@amigosproject",
        },
      ],
    },
  },

  gallery: {
    title: "Gallery",
    underConstructionTitle: "Under Construction",
    body: "We are putting together a collection of moments from our programs. Check back soon!",
  },

  footer: {
    copyright: `© ${new Date().getFullYear()} The Amigos Project. All rights reserved.`,
    note: "One world, Many friends",
  },
} as const;

export type Site = typeof site;
