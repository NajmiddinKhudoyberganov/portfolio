export type Project = {
  slug: string;
  name: string;
  description: string;
  stack: string[];
  link: string; // bo'sh bo'lsa, havola ko'rsatilmaydi
};

export const profile = {
  name: "Najmiddin Khudoyberganov",
  role: "Backend developer",
  intro:
    "I build web applications with Python and Django, and I enjoy working on what happens behind the scenes.",
  about:
    "I hold a Bachelor's degree in Software Engineering (2026, GPA 4.5/5.0). My next goal is a Master's degree in Software Engineering in Germany.",

  skills: {
    Languages: ["Python"],
    Frameworks: ["Django"],
    Databases: ["PostgreSQL"],
    Tools: ["Git", "GitHub"],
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
      period: "", // masalan: "2024 – present"
      details: "Designing and building web and mobile applications.",
    },
  ],

  education: [
    {
      degree: "BSc in Software Engineering",
      school: "", // universitetingiz nomi
      year: "2026",
    },
  ],

  contacts: {
    email: "", // emailingiz
    github: "https://github.com/NajmiddinKhudoyberganov",
    telegram: "",
    linkedin: "",
  },
};