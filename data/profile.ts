export type Project = {
  slug: string;
  name: string;
  description: string;
  stack: string[];
  link: string;
  code?: string;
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
    Tools: ["Git", "GitHub", "Linux", "Postman","pythonanywhere","vercel"],
    Languages: ["Uzbek: Native", "English: B2 (Upper-Intermediate)"],
  },

  projects: [
    {
      slug: "imo-ishora",
      name: "Imo Ishora",
      description:
        "Helps people learn sign language through video lessons by category, fast word search and quizzes that track progress. Used by 40 people.",
      stack: ["Django", "PostgreSQL"],
      link: "https://imoishora.pythonanywhere.com",
      code: "https://github.com/NajmiddinKhudoyberganov/imo_ishora_project",
    },
    {
      slug: "elnur-edu",
      name: "Elnur Edu",
      description:
        "Helps a learning center manage students, groups, subjects and payments, see unpaid balances and export reports to Excel.",
      stack: ["Python", "Django"],
      link: "https://elnuredu.pythonanywhere.com",
      code: "https://github.com/NajmiddinKhudoyberganov/Elnur_edu",
    },
    {
      slug: "english-app",
      name: "English Learning App",
      description:
        "Helps learners study over 9,000 English words across five levels with flashcards, quizzes and video lessons. Used by 60 people.",
      stack: ["Expo", "React Native"],
      link: "https://expo.dev/accounts/sharifboy/projects/english58/builds/3e0aceae-30cf-4453-b681-ad1ec889b172",
      code: "https://github.com/NajmiddinKhudoyberganov/Englishlearningapp",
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
      year: "Sep 2022 – Jun 2026",
      gpa: "4.5/5.0",
    },
  ],

  contacts: {
    email: "khudoyberganovnajmiddin919@gmail.com",
    github: "https://github.com/NajmiddinKhudoyberganov",
    telegram: "https://t.me/najmiddinxudoyberganov",
    linkedin: "",
  },
};