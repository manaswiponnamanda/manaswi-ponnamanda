/**
 * ALL PORTFOLIO CONTENT LIVES HERE.
 * Replace anything in [square brackets] with your own details.
 */

export const profile = {
  name: "Ponnamanda Manaswi",
  role: "BCA Student · Aspiring Software Developer",
  goal: "My goal is to begin my career as a software developer, building reliable, user-friendly applications while continuously growing my skills.",
  location: "Mutyalapalli, Mogalthur Mandal, West Godavari, Andhra Pradesh, India",
  resumeUrl: "#contact",
};

export const about = {
  heading: "Passionate About Programming and Technology",
  paragraphs: [
    "I am a Bachelor of Computer Applications (BCA) student with an interest in programming and software development. I have basic knowledge of C, Java, HTML, CSS, SQL, DBMS, and MS Excel.",
    "I enjoy learning new technologies, improving my technical skills, and solving problems. I am also currently learning Python to expand my programming knowledge.",
    "I am a quick learner, adaptable, and interested in gaining practical experience through internships and real-world projects. My goal is to grow as a software developer and build useful applications.",
  ],
  highlights: [
    { value: "1", label: "Project completed" },
    { value: "8", label: "Technical skills" },
    { value: "2028", label: "Graduation year" },
  ],
};

// Leave period or details as "" to hide them on the card
export const education = [
  {
    degree: "Bachelor of Computer Applications (BCA)",
    institution: "B.V. Raju College, Bhimavaram",
    period: "Graduating 2028",
    score: "CGPA: 8.37",
    details: "",
  },
  {
    degree: "Intermediate (Class XII)",
    institution: "Sri Chaitanya Junior College, Bhimavaram",
    period: "",
    score: "Percentage: 66.60%",
    details: "",
  },
  {
    degree: "SSC (Class X)",
    institution: "S B M Z P P High School, Mutyalapalli",
    period: "",
    score: "Percentage: 60.67%",
    details: "",
  },
];

// level is either a percentage (0–100) that sets the length of the skill bar,
// or a word such as "Beginner" that is shown as a label instead of a bar
export const technicalSkills: { name: string; level: number | string }[] = [
  { name: "C Programming", level: 80 },
  { name: "Java", level: 75 },
  { name: "HTML", level: 90 },
  { name: "CSS", level: 85 },
  { name: "SQL", level: 75 },
  { name: "DBMS", level: 70 },
  { name: "MS Excel", level: 80 },
  { name: "Python", level: "Beginner" },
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
  { name: "Communication", description: "Expressing ideas clearly through speaking and writing." },
  { name: "Teamwork", description: "Working effectively with others to achieve common goals." },
  { name: "Flexibility", description: "Adapting to new tasks, challenges, and situations." },
  { name: "Active Listening", description: "Understanding others carefully and paying attention to their ideas and feedback." },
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
