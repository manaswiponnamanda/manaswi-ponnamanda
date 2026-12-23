/**
 * ALL PORTFOLIO CONTENT LIVES HERE.
 * Replace anything in [square brackets] with your own details.
 */

export const profile = {
  name: "[Your Name]",
  role: "BCA Student · Aspiring Software Developer",
  goal: "My goal is to begin my career as a software developer, building reliable, user-friendly applications while continuously growing my skills.",
  // Put your photo in the public folder (e.g. public/profile.jpg) and set photo: "/profile.jpg"
  photo: "",
  location: "[Your City, Country]",
  resumeUrl: "#contact",
};

export const about = {
  paragraphs: [
    "I am a Bachelor of Computer Applications (BCA) student with a strong interest in programming and technology. I enjoy understanding how software works and turning ideas into working programs.",
    "Through my coursework and personal practice I have built a solid foundation in C, Java, web technologies and databases. I like solving problems step by step and writing clean, organised code.",
    "I am a quick learner who is always curious about new tools and technologies, and I am looking for an opportunity to apply my skills in a professional software development environment.",
  ],
  highlights: [
    { value: "[0]+", label: "Projects completed" },
    { value: "7", label: "Technical skills" },
    { value: "[20XX]", label: "Graduation year" },
  ],
};

export const education = [
  {
    degree: "Bachelor of Computer Applications (BCA)",
    institution: "[Your College / University Name]",
    period: "[20XX] – [20XX]",
    score: "CGPA / Percentage: [__]",
    details: "Core subjects: programming, data structures, DBMS, web technologies and software engineering.",
  },
  {
    degree: "Intermediate (Class XII)",
    institution: "[Your Junior College Name]",
    period: "[20XX] – [20XX]",
    score: "Percentage: [__]%",
    details: "Stream: [Your Stream / Group]",
  },
  {
    degree: "SSC (Class X)",
    institution: "[Your School Name]",
    period: "[20XX]",
    score: "Percentage / GPA: [__]",
    details: "Board: [Your Board Name]",
  },
];

// level is a percentage (0–100) that sets the length of the skill bar
export const technicalSkills = [
  { name: "C Programming", level: 80 },
  { name: "Java", level: 75 },
  { name: "HTML", level: 90 },
  { name: "CSS", level: 85 },
  { name: "SQL", level: 75 },
  { name: "DBMS", level: 70 },
  { name: "MS Excel", level: 80 },
];

export const projects = [
  {
    title: "[Project Title 1]",
    type: "Academic",
    description:
      "[Describe your academic project: what problem it solves, what it does and your role in building it. Example: a Student Management System to store and manage student records.]",
    tech: ["Java", "SQL", "DBMS"],
    link: "",
  },
  {
    title: "[Project Title 2]",
    type: "Academic",
    description:
      "[Describe your second academic project. Example: a Library Management program with menu-driven options to issue, return and search books.]",
    tech: ["C Programming"],
    link: "",
  },
  {
    title: "Personal Portfolio Website",
    type: "Personal",
    description:
      "A responsive personal website presenting my education, skills and projects, with smooth scrolling and animations.",
    tech: ["HTML", "CSS", "JavaScript"],
    link: "",
  },
  {
    title: "[Project Title 4]",
    type: "Personal",
    description:
      "[Describe a personal project. Example: an Excel dashboard that tracks monthly expenses using formulas, charts and pivot tables.]",
    tech: ["MS Excel"],
    link: "",
  },
];

export const softSkills = [
  { name: "Communication", description: "Explaining ideas clearly, in writing and in conversation." },
  { name: "Teamwork", description: "Working well with others towards a shared goal." },
  { name: "Flexibility", description: "Adapting quickly to new tasks, tools and situations." },
  { name: "Active Listening", description: "Understanding requirements and feedback before acting." },
];

export const hobbies = [
  { name: "Drawing", description: "A creative outlet that sharpens my eye for detail and design." },
  { name: "Exploring New Places", description: "Travelling and discovering new cultures and perspectives." },
  { name: "Learning New Technologies", description: "Trying out new tools, languages and trends in tech." },
];

export const contact = {
  email: "[your.email@example.com]",
  linkedin: { label: "linkedin.com/in/[your-profile]", url: "https://www.linkedin.com/" },
  github: { label: "github.com/[your-username]", url: "https://github.com/" },
};
