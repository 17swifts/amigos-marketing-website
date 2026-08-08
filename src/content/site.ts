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
    name: 'Amigos',
    fullName: 'The Amigos Project',
    tagline: 'One world, Many friends',
    logo: '/images/logo.svg',
  },

  nav: [
    { label: 'About us', href: '/#about' },
    { label: 'Our work', href: '/#our-work' },
    { label: 'Our Team', href: '/#our-team' },
    { label: 'Our Mission', href: '/#our-mission' },
    {
      label: 'Current',
      href: '/current/',
      children: [
        { label: 'News', href: '/current/news/' },
        { label: 'Events', href: '/current/events/' },
        { label: 'Blogs', href: '/current/blogs/' },
      ],
    },
    { label: 'Contact us', href: '/contact/' },
    { label: 'Gallery', href: '/gallery/' },
  ],

  hero: {
    headline: ['One world,', 'Many friends'],
    ctaLabel: 'Get Involved',
    ctaHref: '/contact/',
  },

  about: {
    eyebrow: 'About us',
    title: 'About us',
    paragraphs: [
      "Amigos is an online learning initiative connecting 10-12-year-old students from Uganda and the Netherlands. Through regular interactive activities aligned with both countries' curricula, we help children explore global topics, break stereotypes early, and build lifelong friendships across continents.",
      'Our goal is to bridge the geographical and cultural gaps, encouraging dialogue, and promoting a sense of global community and fostering a cross-cultural understanding and friendship among kids in schools from Uganda and the Netherlands through an online platform.',
    ],
    foundingStory: {
      title: 'Founding Story',
      intro:
        'The Amigos Project was born from a shared vision and a journey that inspired us to think differently about connection, culture, and giving back. What started as an experience in Tanzania soon became the beginning of something much bigger.',
      stories: [
        {
          paragraphs: [
            'It all started in 2023 with a journey to Tanzania. For us, visiting Africa was something we had wanted to do for a long time, inspired by its people, culture, and way of life.',
            'During our time there, we visited an orphanage and saw firsthand how much support was needed. While fundraising for the orphanage, we began to realize that we wanted to do more than provide one-time help. We started asking ourselves how we could create something more sustainable and meaningful.',
            'At the same time, the experience made us think about children back home and how important it is for them to learn about different cultures from an early age. We wanted to find a way to bring these two worlds together: helping children discover and understand other cultures while creating ongoing support for meaningful projects and volunteer initiatives.',
          ],
        },
      ],
      image: '/images/founding-story.png',
      imageAlt: 'Children embracing during a visit in Africa',
    },
  },

  work: {
    eyebrow: 'Our work',
    title: 'How do we do this?',
    body: "In an increasingly interconnected world, it's crucial for children to develop a global perspective early on. This program provides them with the opportunity to understand, appreciate, and respect diverse cultures, preparing them for a future where collaboration and cultural competence are essential skills. Children often develop stereotypes based on limited exposure. This program aims to break down these stereotypes by allowing kids to interact with peers from different backgrounds, challenging preconceived notions and fostering a more inclusive mindset. Connecting with peers from a different part of the world helps children develop social and emotional skills. They learn to navigate differences, express themselves effectively, and build relationships, contributing to their overall well-being.",
    vision: {
      title: 'Our vision',
      points: [
        'A world where children grow up connected',
        'A classroom without borders',
        'A platform that grows across regions',
      ],
    },
    goal: {
      title: 'Our goal',
      points: [
        'Breaking stereotypes before they form through meaningful friendships across continents',
        'Building empathy and global awareness',
        'Supporting educational initiatives in Uganda and the Netherlands',
      ],
    },
  },

  team: {
    eyebrow: 'Our Team',
    title: 'Meet the team',
    founders: [
      {
        name: 'Afra',
        role: 'Founder',
        photo: '/images/team/afra.jpeg',
      },
      {
        name: 'Adile',
        role: 'Founder',
        photo: '/images/team/adile.jpeg',
      },
    ],
    coordinators: [
      {
        name: 'Sofia',
        role: 'Project Coordinator, LinkedIn',
        photo: '/images/team/sofia.jpg',
      },
      {
        name: 'Daniela',
        role: 'Project Coordinator, Instagram',
        photo: '/images/team/daniela.jpeg',
      },
      {
        name: 'Nancy',
        role: 'Project Coordinator',
        photo: '/images/team/nancy.jpeg',
      },
      {
        name: 'Afia',
        role: 'Project Coordinator',
        photo: '/images/team/afia.jpg',
      },
      {
        name: 'Ellen',
        role: 'Project Coordinator, TikTok',
        photo: '/images/team/ellen.jpeg',
      },
      {
        name: 'Elif',
        role: 'Project Coordinator',
        photo: '/images/team/elif.jpeg',
      },
      {
        name: 'Debo',
        role: 'Project Coordinator',
        photo: '/images/team/debo.jpeg',
      },
      {
        name: 'Vlada',
        role: 'Project Coordinator',
        photo: '/images/team/vlada.svg',
      },
    ],
  },

  mission: {
    eyebrow: 'Our Mission',
    title: 'Support our Mission',
    paragraphs: [
      'Your support helps us create meaningful connections between students in Uganda and the Netherlands. By supporting the Amigos Project through funding, expertise, or collaboration, you help children learn from one another, challenge stereotypes, and grow into open-minded global citizens.',
      'Your contribution enables us to develop inclusive educational activities and expand access to intercultural learning opportunities. Together, we can build bridges across cultures and invest in a more connected future.',
    ],
    ctaLabel: 'Get Involved',
    ctaHref: '/contact/',
  },

  contact: {
    eyebrow: 'Contact us',
    title: 'Contact us',
    intro:
      'Your interest and support help us grow and create meaningful intercultural learning experiences for children. Whether you are reaching out with an idea, a collaboration, or support, we would love to hear from you.',
    form: {
      audienceLabel: 'I am reaching out as:',
      audienceOptions: [
        'Individual',
        'Organisation/Foundation',
        'School or educational Institution',
        'Company',
        'Other',
      ],
      messageLabel:
        'Please tell us about your query, and we will direct you to the correct member of our Team',
      submitLabel: 'Send message',
      successTitle: 'Thank you!',
      successBody:
        'Your message has been sent. A member of our team will be in touch soon.',
      errorTitle: 'Something went wrong',
      errorBody:
        "We couldn't send your message. Please try again, or email us directly at amigos@timetohelp.nl.",
    },
    direct: {
      title: 'Prefer to reach out directly?',
      subtitle: 'Contact details',
      channels: [
        {
          kind: 'email',
          label: 'Email',
          value: 'amigos@timetohelp.nl',
          href: 'mailto:amigos@timetohelp.nl',
        },
        {
          kind: 'linkedin',
          label: 'LinkedIn',
          value: 'company/amigos-project',
          href: 'https://www.linkedin.com/company/amigos-project/posts/?feedView=all',
        },
        {
          kind: 'instagram',
          label: 'Instagram',
          value: 'amigos_project.co',
          href: 'https://www.instagram.com/amigos_project.co',
        },
        {
          kind: 'tiktok',
          label: 'TikTok',
          value: '@amigosproject',
          href: 'https://www.tiktok.com/@amigosproject',
        },
      ],
    },
  },

  current: {
    title: 'Current',
    intro:
      'Stay up to date with the latest news, events, and stories from The Amigos Project.',

    categories: [
      {
        label: 'News',
        href: '/current/news/',
      },
      {
        label: 'Events',
        href: '/current/events/',
      },
      {
        label: 'Blogs',
        href: '/current/blogs/',
      },
    ],

    news: [
      {
        slug: 'netherlands-festival-of-education',
        date: '6 June 2026',
        location: 'The Hague, Netherlands',
        title:
          'We Were at the Netherlands Festival of Education – and the Conversations Were Everything.',
        excerpt:
          'On June 6th, The Amigos Project joined over 1,000 educators, school leaders, and education innovators at the very first Netherlands Festival of Education in The Hague. For a project built on the belief that connection changes everything, being in a room full of people who share that belief felt exactly right.',
        image: '/images/festival-of-education/festival1.jpeg',

        paragraphs: [
          'On June 6th, The Amigos Project joined over 1,000 educators, school leaders, and education innovators at the very first Netherlands Festival of Education in The Hague. For a project built on the belief that connection changes everything, being in a room full of people who share that belief felt exactly right.',
          'Throughout the day we spoke with teachers, coordinators, and school directors who were genuinely curious about what it looks like when a 10-year-old in the Netherlands builds a friendship with a peer in Uganda. We heard questions that challenged us, ideas that inspired us, and stories that reminded us exactly why we started Amigos in the first place.',
          'We brought our flyers, our story, and our energy – and left with new contacts, new perspectives, and a growing sense that the moment for intercultural education in Dutch schools is now.',
          "If we spoke at the festival and you'd like to continue the conversation, we'd love to hear from you. And if you missed us – we're not going anywhere.",
        ],

        ctaLabel: 'Learn more by getting in touch with us!',
        ctaHref: '/contact/',

        gallery: [
          '/images/festival-of-education/festival2.jpeg',
          '/images/festival-of-education/festival3.jpeg',
          '/images/festival-of-education/festival4.jpeg',
          '/images/festival-of-education/festival8.jpeg',
          '/images/festival-of-education/festival10.jpeg',
        ],
      },
    ],
  },

  gallery: {
    title: 'Gallery',
    intro: 'Explore moments from our events, meetings, and activities.',

    collections: [
      {
        slug: 'festival-of-education',
        title: 'Festival of Education',
        cover: '/images/festival-of-education/festival1.jpeg',
        description: 'Moments from the Netherlands Festival of Education.',
        images: [
          '/images/festival-of-education/festival1.jpeg',
          '/images/festival-of-education/festival2.jpeg',
          '/images/festival-of-education/festival3.jpeg',
          '/images/festival-of-education/festival4.jpeg',
          '/images/festival-of-education/festival5.jpeg',
          '/images/festival-of-education/festival6.jpeg',
          '/images/festival-of-education/festival7.jpeg',
          '/images/festival-of-education/festival8.jpeg',
          '/images/festival-of-education/festival9.jpeg',
          '/images/festival-of-education/festival10.jpeg',
        ],
      },
      {
        slug: 'meetings',
        title: 'Meetings',
        cover: '/images/meetings/meetings7.jpeg',
        description: 'Moments from Amigos Project meetings and team sessions.',
        images: [
          '/images/meetings/meetings1.jpeg',
          '/images/meetings/meetings2.jpeg',
          '/images/meetings/meetings3.jpeg',
          '/images/meetings/meetings4.jpeg',
          '/images/meetings/meetings5.jpeg',
          '/images/meetings/meetings6.jpeg',
          '/images/meetings/meetings7.jpeg',
          '/images/meetings/meetings8.jpeg',
          '/images/meetings/meetings9.jpeg',
          '/images/meetings/meetings10.jpeg',
          '/images/meetings/meetings11.jpeg',
          '/images/meetings/meetings12.jpeg',
          '/images/meetings/meetings13.jpeg',
          '/images/meetings/meetings14.jpeg',
          '/images/meetings/meetings15.jpeg',
          '/images/meetings/meetings16.jpeg',
          '/images/meetings/meetings17.jpeg',
        ],
      },
    ],
  },

  footer: {
    copyright: `© ${new Date().getFullYear()} The Amigos Project. All rights reserved.`,
    note: 'One world, Many friends',
  },
} as const;

export type Site = typeof site;
