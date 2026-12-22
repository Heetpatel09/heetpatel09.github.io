export const ABOUT = {
  introduction: [
    "I'm an engineering student who enjoys understanding how things work, breaking down complex problems and finding ways to improve existing systems.",
    "I believe the best solutions emerge through curiosity, experimentation and collaboration.",
  ],
  principles: [
    "Analytical thinking",
    "Continuous learning",
    "Collaborative development",
    "Systematic improvement",
  ],
  biography:
    "Heet Patel is a B.Tech Artificial Intelligence and Data Science student at Parul University, expected to graduate in 2028. His interests sit at the intersection of data science, data engineering, analytical problem-solving and collaborative software development.",
  philosophy:
    "He approaches problems by clarifying the system first, testing assumptions in small steps and improving the result with feedback from others.",
  workingStyle:
    "His working style values structured reasoning, shared context and practical iteration over unnecessary complexity.",
  aspirations:
    "He is working toward opportunities where he can contribute to data-informed products and learn alongside thoughtful engineering teams.",
  interests: ["Mathematics", "Logic", "Programming", "Singing"],
} as const;

export const JOURNEY = [
  {
    title: "B.Tech Artificial Intelligence and Data Science",
    organization: "Parul University",
    period: "2024–2028 (expected)",
    description: "Undergraduate study focused on artificial intelligence, data science and engineering foundations.",
  },
  {
    title: "TimeWise",
    organization: "Project milestone",
    description: "Collaborative engineering work with team leadership responsibilities.",
  },
  {
    title: "TransitOps",
    organization: "Odoo hackathon",
    description: "Rapid prototype development during a one-day team hackathon.",
  },
  {
    title: "Honorary Mention Award — TimeWise",
    organization: "University Tech Expo",
    description: "Recognition for the TimeWise project at the university Tech Expo.",
  },
  {
    title: "Current direction",
    organization: "Professional development",
    description: "Learning across Data Science and Engineering.",
  },
] as const;

export const SKILL_CATEGORIES = [
  {
    name: "Programming",
    context: "Foundational programming and problem-solving practice.",
    skills: ["Python", "Java", "C", "C++", "JavaScript"],
  },
  {
    name: "Data Science",
    context: "Learning and exploratory data-analysis tooling.",
    skills: ["NumPy", "Pandas", "Matplotlib", "Seaborn"],
  },
  {
    name: "Databases",
    context: "Data modelling and persistence across coursework and projects.",
    skills: ["MySQL", "Oracle", "MongoDB", "Firestore"],
  },
  {
    name: "Web Development",
    context: "Practical web systems and ongoing framework learning.",
    skills: ["HTML", "CSS", "React", "Node.js", "Express", "Flask", "Django"],
  },
  {
    name: "Cloud & Data Engineering",
    context: "Foundational cloud and data-engineering learning.",
    skills: ["AWS Fundamentals", "Firebase", "Hadoop", "Spark"],
  },
  {
    name: "Development Tools",
    context: "Tools used to build, inspect and collaborate on software.",
    skills: ["Git", "GitHub", "VS Code", "IntelliJ IDEA", "Postman"],
  },
] as const;

const IBM_CREDENTIALS = [
  "Data Science 101",
  "Data Science Foundation Level 2",
  "Data Science Methodology",
  "Data Science Tools",
  "Applied Data Science using Python",
  "Data Visualization with Python",
  "Big Data Foundations",
  "Hadoop 101",
  "Spark Fundamentals I",
].map((title) => ({ title, issuer: "IBM", category: "Course completion" as const }));

export const CREDENTIALS = [
  ...IBM_CREDENTIALS,
    { title: "HTML & CSS", issuer: "IT Specialist", category: "Certification" as const },
    { title: "JavaScript", issuer: "IT Specialist", category: "Certification" as const },
    { title: "Cloud Practitioner Essentials", issuer: "AWS", category: "Learning credential" as const },
    { title: "Cloud Foundations", issuer: "AWS", category: "Learning credential" as const },
    {
      title: "Python credential",
      issuer: "United Latino Students Association",
      category: "Credential" as const,
    },
    {
      title: "Honorary Mention Award — TimeWise",
      issuer: "University Tech Expo",
      category: "Award" as const,
    },
    {
      title: "University talent test — top 3,000 among 25,000+ participants",
      issuer: "University talent test",
      category: "Achievement" as const,
    },
  ] as const;

export type CredentialCategory = (typeof CREDENTIALS)[number]["category"];

export const EXPLORATIONS = [
  {
    title: "MarketPulse",
    status: "Planning",
    description: "A proposed B2B intelligence platform for company, contact and lead workflows.",
    projectSlug: "marketpulse",
  },
  {
    title: "Intelligent Document & Data Quality Systems",
    status: "Research exploration",
    description:
      "A proposed minor-project exploration combining information extraction, document intelligence and automated data-quality monitoring.",
  },
  {
    title: "Machine Learning & Data Engineering",
    status: "Learning",
    description: "Ongoing learning across machine learning concepts and data-engineering practices.",
  },
] as const;
