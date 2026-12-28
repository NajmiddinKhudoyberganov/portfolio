export type Project = {
  slug: string;
  name: string;
  description: string;
  stack: string[];
  link: string;
};

export const profile = {
  name: "Najmiddin Khudoyberganov",
  role: "Backend developer",
  intro:
    "I build web applications with Python and Django, and I enjoy working on what happens behind the scenes.",
  about:
    "I am a 22-year-old developer with a Bachelor's degree in Software Engineering from Urgench State University (2026, GPA 4.5/5.0). My English level is B2. I am also interested in mathematics and chess.",

  skills: {
    Frontend: ["HTML", "CSS", "JavaScript", "HBS", "React Native", "Expo"],
    Backend: ["Python", "Django", "Node.js", "Express"],
    Databases: ["PostgreSQL", "MongoDB", "MySQL", "Mongoose"],
    Tools: ["Git", "GitHub", "Linux"],
    Spoken: ["English (B2)"],
  },

  projects: [
    {
      slug: "elnur-edu",
      name: "Elnur Edu",
      description: "A website for an offline learning center.",
      stack: ["Python", "Django"],
      link: "",
    },
    {
      slug: "english-app",
      name: "English Learning App",
      description: "A mobile app for learning English.",
      stack: ["Expo", "React Native"],
      link: "",
    },
    {
      slug: "sign-language",
      name: "Imo Ishora",
      description: "A sign language web project.",
      stack: ["Django", "PostgreSQL"],
      link: "",
    },
  ] as Project[],

  experience: [
    {
      title: "Independent projects",
      period: "",
      details: "Designing and building web and mobile applications.",
    },
  ],

  education: [
    {
      degree: "BSc in Software Engineering",
      school: "Urgench State University",
      year: "2026",
    },
  ],

  contacts: {
    email: "khudoyberganovnajmiddin919@gmail.com",
    github: "https://github.com/NajmiddinKhudoyberganov",
    telegram: "https://t.me/najmiddinxudoyberganov",
    linkedin: "",
  },
};