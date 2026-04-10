interface SocialLinks {
  facebook: string;
  instagram: string;
  twitter: string;
  dribbble: string;
  github: string;
  email: string;
}

interface HeroData {
  intro: string;
  name: string;
  occupation: string[];
  desc: string;
  resume: string;
  contact: string;
  social: SocialLinks;
}

interface Skill {
  titleSkill: string;
  descSkill: string;
}

interface DataType {
  hero: HeroData;
  about: { title: string; desc: string };
  project: { title: string };
  tools: { title: string; desc: string; skills: Skill[] };
  contact: { title: string; after: string; desc: string; placeholder: string };
  footer: {
    desc: string;
    social: SocialLinks;
    copyright: { before: string; after: string };
  };
}

export const data: DataType = {
  hero: {
    intro: " Hey, Welcome to my Site",
    name: "I'm Agus Wibawa",
    occupation: ["Software Engineer", "Software Designer"],
    desc: "passionate software designer and engineer based in Bali with expertise in building visually stunning interfaces using the latest technologies.Let's collaborate to bring your website vision to life and create something remarkable",
    resume: "AgusWibawa-WebDesigner-CV.pdf",
    contact:
      "https://mail.google.com/mail/?view=cm&fs=1&to=dekgusnfs@gmail.com",
    social: {
      facebook: "https://facebook.com/aguswibawas/",
      instagram: "https://instagram.com/justadynamicnerds/",
      twitter: "https://twitter.com/justdynamicnerd",
      dribbble: "https://dribbble.com/aguswibawa",
      github: "https://github.com/wibawasuyadnya",
      email:
        "https://mail.google.com/mail/?view=cm&fs=1&to=dekgusnfs@gmail.com",
    },
  },
  about: {
    title: "About me",
    desc: "I am an enthusiastic software designer and engineer based in beautiful Bali. I've a strong understanding of user-centered design principles and I am skilled in using Front End Stack to create interactive and engaging experiences. I am also proficient in working with back-end developers to ensure that my designs are implemented correctly and efficiently. I am confident in my ability to help bring your website vision to life, whether through building it from scratch or maintaining an existing site. I am open to both remote and full-time work opportunities and am able to easily adapt to your preferred workflow and collaborate effectively with your team. If you're interested in working with me, please don't hesitate to get in touch for more information :3",
  },

  project: {
    title: "My Projects",
  },

  tools: {
    title: "Technologies",
    desc: "I have accumulated significant experience working with various technologies. My current focus is on honing my skills with Node.js one of the powerful tools for building modern, dynamic web applications.",
    skills: [
      {
        titleSkill: "UI/UX",
        descSkill: " Figma, Canva, Adobe illustrator, Zeplin, Adobe XD.",
      },
      {
        titleSkill: "Front End",
        descSkill:
          " WordPress, Bulma, GSAP, Bootstrap, TailwindCSS, Material Desgin, jQuery, Gatsby, NextJs, ReactJs, Typescript, Angular.",
      },
      {
        titleSkill: "Back End",
        descSkill:
          "WordPress, NodeJs, Sanity, Rest API, Strapi, Express, NextJs.",
      },
      {
        titleSkill: "Other",
        descSkill:
          "MySQL, GraphQL, GROQ, Docker, Kubernetes, Git, Trello, Jira.",
      },
    ],
  },

  contact: {
    title: "Interested to collaborating with me?",
    after:
      "You've reach the end thanks alot! Interested in working together? Contact me if so.",
    desc: "I'm always open to discussing product design work or partnership opportunities.",
    placeholder: "Reach Out",
  },

  footer: {
    desc: "Desgined & Built by Agus Wibawa",
    social: {
      facebook: "https://facebook.com/aguswibawas/",
      instagram: "https://instagram.com/justadynamicnerds/",
      twitter: "https://twitter.com/justdynamicnerd",
      dribbble: "https://dribbble.com/aguswibawa",
      github: "https://github.com/wibawasuyadnya",
      email:
        "https://mail.google.com/mail/?view=cm&fs=1&to=dekgusnfs@gmail.com",
    },
    copyright: {
      before: "Copyright ©",
      after: "aguswibawa.com",
    },
  },
};

export interface TimelineItem {
  year: number;
  desc: string;
}

export const timelineData: TimelineItem[] = [
  {
    year: 2019,
    desc: "trainee digital marketing",
  },
  {
    year: 2020,
    desc: "Starting Career as Website Designer",
  },
  {
    year: 2021,
    desc: "Becoming Junior Front End Developer",
  },
  {
    year: 2022,
    desc: "Starting my first Front End Developer Career",
  },
  {
    year: 2023,
    desc: "Diving Completely to Full-Stack NodeJs World",
  },
];

export const fourcode = {
  title: "Oops, Looks Like You're Lost",
  desc: "We're sorry, but the page you're looking for seems to be missing. It may have been removed or never existed in the first place.",
  buttonPlaceholder: "Let's Get You Back on Track",
};

export const blogdata = {
  main: {
    title: "Welcome to Blog",
    startDesc:
      "Discover captivating stories, gain expert insights, and stay up-to-date with the latest trends. Whether you're a seasoned professional seeking inspiration or a curious learner eager to broaden your understanding, this blog is your gateway to enlightenment.",
    endDesc:
      "Welcome to a world of infinite possibilities. Welcome to my knowledge base.",
  },
  category: {
    title: "Discover: ",
  },
  author: {
    title: "Welcome to",
    endTitle: "Blog",
  },
};

export const aboutdata = {
  title: "Made Agus Wibawa Suyadnya",
  description: "lorem ipsum dolor sit amet",
  button: [
    {
      placeholder: "Download CV",
      href: "/cv.pdf",
    },
    {
      placholder: "Contact Me",
      href: "/#contact",
    },
  ],
};

export const categoryhero = {
  title: "Discover All Categories",
  description:
    "I'm excited to share our vast selection of topics, carefully curated to cater to your varied interests. Our articles, expert insights, and thought-provoking discussions will leave you enriched and inspired.",
};

export const categoryList = {
  title: "Here are some of the topics you can find on My blog",
};
