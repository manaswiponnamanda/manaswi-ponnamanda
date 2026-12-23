/**
 * ALL PORTFOLIO CONTENT LIVES HERE.
 * Replace anything in [square brackets] with your own details.
 */

export const profile = {
  name: "Ponnamanda Manaswi",
  role: "BCA Student · Aspiring Software Developer",
  goal: "My goal is to begin my career as a software developer, building reliable, user-friendly applications while continuously growing my skills.",
  // Put your photo in the public folder (e.g. public/profile.jpg) and set photo: "/profile.jpg"
  photo: "",
  location: "Mutyalapalli, Mogalthur Mandal, West Godavari, Andhra Pradesh, India",
  resumeUrl: "#contact",
};

export const about = {
  paragraphs: [
    "I am a Bachelor of Computer Applications (BCA) student with a strong interest in programming and technology. I enjoy understanding how software works and turning ideas into working programs.",
    "Through my coursework and personal practice I have built a solid foundation in C, Java, web technologies and databases. I like solving problems step by step and writing clean, organised code.",
    "I am a quick learner who is always curious about new tools and technologies, and I am looking for an opportunity to apply my skills in a professional software development environment.",
  ],
  highlights: [
    { value: "1", label: "Project completed" },
    { value: "8", label: "Technical skills" },
    { value: "2028", label: "Graduation year" },
  ],
};

export const education = [
  {
    degree: "Bachelor of Computer Applications (BCA)",
    institution: "B.V. Raju College, Bhimavaram",
    period: "[20XX] – 2028",
    score: "CGPA / Percentage: [__]",
    details: "Core subjects: programming, data structures, DBMS, web technologies and software engineering.",
  },
  {
    degree: "Intermediate (Class XII)",
    institution: "Sri Chaitanya Junior College, Bhimavaram",
    period: "[20XX] – [20XX]",
    score: "Percentage: [__]%",
    details: "Stream: [Your Stream / Group]",
  },
  {
    degree: "SSC (Class X)",
    institution: "S B M Z P P High School, Mutyalapalli",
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
  { name: "Python", level: 70 },
];

export const projects = [
  {
    title: "Personal Portfolio Website",
    type: "Personal",
    description:
      "A responsive personal website presenting my education, skills and projects, with smooth scrolling and animations.",
    tech: ["HTML", "CSS", "JavaScript"],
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
  email: "manaswi594@gmail.com",
  linkedin: {
    label: "linkedin.com/in/manaswi-ponnamanda-52348a389",
    url: "https://www.linkedin.com/in/manaswi-ponnamanda-52348a389",
  },
  github: { label: "github.com/manaswiponnamanda", url: "https://github.com/manaswiponnamanda" },
};
