// Single source of truth for the portfolio content.
// Used by the page sections, the offline chatbot, and the Cloudflare Worker's
// system prompt (worker/src/index.js imports this file).

export const profile = {
  name: "Chetan Shrestha",
  shortName: "Chetan",
  title: "AI/ML Engineer · MS in Artificial Intelligence",
  location: "Laramie, Wyoming, US",
  email: "chetangenp@gmail.com",
  website: "https://cshrestha.com.np",
  github: "https://github.com/chetanstha",
  linkedin: "https://www.linkedin.com/in/chetanshrestha00/",
  resumeUrl: "/Chetan_Shrestha_Resume.pdf",
  roles: [
    "AI/ML Engineer",
    "Generative AI Developer",
    "Graduate Researcher",
    "Full-Stack Developer",
    "Data Analyst",
  ],
  status: "MS in AI @ University of Wyoming · Graduate Research & Teaching Assistant",
  tagline:
    "I build AI-powered products: LLM and agentic automation, computer vision and full-stack web apps, from research prototype to production.",
  about: [
    "I'm an AI/ML engineer pursuing a Master of Science in Artificial Intelligence at the University of Wyoming, where I also work as a Graduate Research & Teaching Assistant in the Department of Electrical Engineering and Computer Science.",
    "Before grad school I spent three years at Genpact, first as a Process Developer and then as a Senior Data Analyst / Business Analyst. I built Generative AI and agentic automation tools with React, Flask and Streamlit, contract-data extraction pipelines, Power BI dashboards and classical ML models that turned business problems into working software.",
    "I care about the full path from idea to deployment: clean data, sound models, usable interfaces and reliable cloud infrastructure on AWS and Azure. I'm also a published researcher in computer vision.",
  ],
  highlights: [
    { label: "Years in industry", value: 3, suffix: "+" },
    { label: "Projects", value: 9 },
    { label: "Publications", value: 2 },
    { label: "Awards", value: 2 },
  ],
};

export const experience = [
  {
    role: "Graduate Research & Teaching Assistant",
    org: "University of Wyoming",
    period: "Aug 2026 – Present",
    mode: "On-site",
    current: true,
    points: [
      "Conduct AI/ML research end to end: literature reviews, data preparation, model development, experimentation and performance evaluation.",
      "Assist faculty with research projects in machine learning, deep learning, Generative AI and emerging AI technologies.",
      "Support AI and computer science courses by preparing materials, running lab sessions and giving academic guidance.",
      "Mentor students in programming, ML algorithms and hands-on AI implementation, including debugging and project support.",
      "Document findings and contribute to technical reports, presentations and research publications.",
    ],
    tech: ["Machine Learning", "Deep Learning", "Generative AI", "Python", "Research"],
  },
  {
    role: "Senior Data Analyst | Business Analyst",
    org: "Genpact",
    period: "Jun 2025 – Jul 2026",
    mode: "Hybrid",
    points: [
      "Applied Generative AI and Agentic AI frameworks to complex business problems and automated decision-making.",
      "Translated complex business requirements into actionable technical solutions using advanced analytics tools.",
      "Built AI-powered tools and automation systems with React and Flask, integrating LLMs to streamline workflows.",
      "Identified gaps in existing systems and proposed data-backed improvements aligned with organizational goals.",
      "Used advanced analytics and visualization to derive insights for strategic decisions and performance optimization.",
    ],
    tech: ["Agentic AI", "LLMs", "React", "Flask", "Analytics"],
  },
  {
    role: "Process Developer",
    org: "Genpact",
    period: "Jun 2023 – Jun 2025",
    mode: "Hybrid",
    points: [
      "Built web applications with Flask, Streamlit and React.js, using Generative AI to automate existing processes, from development to deployment.",
      "Developed tools that extract data from contracts, streamlining contract digitization.",
      "Designed Power BI dashboards that made business trends easy for stakeholders to understand.",
      "Built classification and regression models with SVM, KNN, LSTM and feed-forward neural networks.",
    ],
    tech: ["Generative AI", "Streamlit", "React.js", "Power BI", "scikit-learn"],
  },
  {
    role: "ITO & Cloud Intern",
    org: "DXC Technology",
    period: "Apr 2023 – Jun 2023",
    mode: "Hybrid",
    points: [
      "Learned Microsoft Azure DevOps, AWS DevOps and Docker.",
      "Worked with Terraform, CI/CD pipelines and networking fundamentals.",
    ],
    tech: ["Azure DevOps", "AWS", "Docker", "Terraform", "CI/CD"],
  },
];

export const education = [
  {
    degree: "Master of Science in Artificial Intelligence",
    school: "University of Wyoming",
    place: "Laramie, Wyoming, US",
    period: "2026 – Present",
    detail: "Full Graduate Assistantship, Department of EECS",
  },
  {
    degree: "B.Tech in Computer Science & Technology (Artificial Intelligence)",
    school: "Jain (Deemed-to-be University)",
    place: "Bengaluru, India",
    period: "2019 – 2023",
    detail: "CGPA 8.809 / 10 · Study in India full scholarship",
  },
  {
    degree: "High School / +2",
    school: "Uniglobe SS / College",
    place: "Kathmandu, Nepal",
    period: "2017 – 2019",
    detail: "CGPA 3.26 / 4",
  },
];

export const projectCategories = ["All", "AI / ML", "Generative AI", "Web", "Data", "Cloud"];

export const projects = [
  {
    title: "Facial Biometrics-Based Attendance Tracking System",
    description:
      "A web app that marks attendance with face recognition. Records are stored both on-site and in the cloud on Amazon DynamoDB. Published in IJRASET (2023).",
    image: "/images/projects/attendance.png",
    categories: ["AI / ML", "Web", "Cloud"],
    tech: ["Python", "OpenCV", "AWS", "DynamoDB", "Bootstrap"],
    links: [{ label: "Paper", href: "https://doi.org/10.22214/ijraset.2023.52698" }],
    featured: true,
  },
  {
    title: "Skin Disease Detection with Deep Learning",
    description:
      "A website where users photograph an affected area of skin and upload it. A CNN model classifies it into one of 7 types of skin cancer.",
    image: "/images/projects/skin.jpg",
    categories: ["AI / ML", "Web"],
    tech: ["Python", "CNN", "HTML/CSS/JS"],
    featured: true,
  },
  {
    title: "Text Summarization Using NLP",
    description:
      "A Python tool that extracts concise, relevant summaries from long text using tokenization, normalization, stop-word removal and stemming/lemmatization.",
    image: "/images/projects/text.png",
    categories: ["AI / ML"],
    tech: ["Python", "NLP"],
    featured: true,
  },
  {
    title: "Real-Time Semantic Image Segmentation",
    description:
      "Research on a novel framework for real-time semantic segmentation of images, published in the International Research Journal on Advance Science Hub (2023).",
    image: "/images/projects/ai.jpg",
    categories: ["AI / ML"],
    tech: ["Computer Vision", "Deep Learning", "Python"],
    links: [{ label: "Paper", href: "https://doi.org/10.47392/irjash.2023.S016" }],
  },
  {
    title: "Agentic AI & GenAI Automation Tools",
    description:
      "AI-powered tools built at Genpact that integrate LLMs and agentic frameworks into React + Flask apps to automate business workflows and decision-making.",
    image: "/images/projects/automat.jpg",
    categories: ["Generative AI", "Web"],
    tech: ["LLMs", "LangChain", "OpenAI API", "React", "Flask"],
  },
  {
    title: "Contract Data Extraction",
    description:
      "Tools that extract key fields from contracts automatically, streamlining contract digitization processes.",
    image: "/images/projects/ui.jpg",
    categories: ["Generative AI", "Data"],
    tech: ["Python", "Generative AI", "Streamlit"],
  },
  {
    title: "Business Insights Dashboards",
    description:
      "Interactive Power BI dashboards that turn operational data into clear trends and insights for stakeholders.",
    image: "/images/projects/powerbi.png",
    categories: ["Data"],
    tech: ["Power BI", "Data Visualization"],
  },
  {
    title: "Predictive ML Models",
    description:
      "Classification and regression models built with SVM, KNN, LSTM and feed-forward neural networks for business forecasting and prediction.",
    image: "/images/projects/cloud.png",
    categories: ["AI / ML", "Data"],
    tech: ["scikit-learn", "TensorFlow", "NumPy", "Pandas"],
  },
  {
    title: "Full-Stack Web Applications",
    description:
      "Responsive web apps with Flask, Streamlit and React.js, delivered end to end from development to deployment.",
    image: "/images/projects/web.jpg",
    categories: ["Web"],
    tech: ["React.js", "Flask", "Tailwind CSS", "Streamlit"],
  },
];

export const skills = [
  { group: "Languages", items: ["Python", "JavaScript", "HTML", "CSS"] },
  {
    group: "AI / ML",
    items: ["LLMs", "Generative AI", "Agentic AI", "LangChain", "OpenAI API", "Computer Vision", "NLP", "Deep Learning"],
  },
  { group: "Libraries", items: ["scikit-learn", "TensorFlow", "NumPy", "Pandas", "OpenCV", "Bootstrap", "Tailwind CSS"] },
  { group: "Frameworks", items: ["Flask", "Streamlit", "React.js"] },
  { group: "Cloud & Data", items: ["AWS", "Microsoft Azure", "DynamoDB", "MySQL", "Power BI", "Docker", "Terraform"] },
  { group: "Tools", items: ["VS Code", "Git", "GitHub", "CI/CD"] },
];

export const coursework = [
  "Data Structures & Algorithms",
  "Operating Systems",
  "Object-Oriented Programming",
  "Database Management Systems",
  "Computer Vision",
  "Data Mining",
  "Reinforcement Learning",
];

export const publications = [
  {
    title: "Facial Biometrics-Based Attendance Tracking System",
    venue: "International Journal for Research in Applied Science and Engineering Technology (IJRASET)",
    year: "2023",
    type: "Research Paper",
    authors: "Dr. Devaraj Verma C, Sukirti Maskey, Chetan Shrestha, Sandeep Dhungana, Ahmad Alkhuder",
    doi: "10.22214/ijraset.2023.52698",
  },
  {
    title: "Novel Framework for Real-Time Semantic Image Segmentation",
    venue: "International Research Journal on Advance Science Hub (IRJASH)",
    year: "2023",
    type: "Research Article",
    authors: "Sukirti Maskey, Chetan Shrestha, Sandeep Dhungana, Prof. Dr. Yashpal Singh, Dr. Anantha Babu",
    doi: "10.47392/irjash.2023.S016",
  },
];

export const awards = [
  {
    title: "Master's Graduate Assistantship",
    org: "University of Wyoming · EECS",
    date: "Aug 2026",
    description:
      "Full Graduate Assistantship with a stipend for the 2026–2027 academic year to pursue the M.S. in Artificial Intelligence while contributing to teaching and research.",
  },
  {
    title: "Study in India (SII) Scholarship",
    org: "Government of India",
    date: "Sept 2019",
    description:
      "Full scholarship worth USD $9,000 per year for the B.Tech at Jain University, recognizing academic excellence and leadership potential.",
  },
  {
    title: "Faculty Development Program — Instructor",
    org: "Proudhadevaraya Institute of Technology (VTU)",
    date: "Apr 2025",
    description:
      "Co-led a 5-day program introducing Generative AI to CS and non-CS faculty and students, demonstrating end-to-end Gen-AI apps with Streamlit, React.js and AWS.",
  },
];

export const certifications = ["Dataiku Core Designer", "AWS Essentials — Hands-on Learning"];

export const interests = [
  "Web Design & Development",
  "Artificial Intelligence",
  "Machine Learning",
  "Generative AI",
  "Cloud Security",
];

// Plain-text knowledge base for the AI assistant's system prompt.
export function buildKnowledgeBase() {
  const lines = [];
  lines.push(`# ${profile.name}`);
  lines.push(`${profile.title}. Based in ${profile.location}.`);
  lines.push(`Email: ${profile.email} | GitHub: ${profile.github} | LinkedIn: ${profile.linkedin} | Website: ${profile.website}`);
  lines.push("", "## About", ...profile.about);
  lines.push("", "## Experience");
  for (const e of experience) {
    lines.push(`### ${e.role}, ${e.org} (${e.period}, ${e.mode})`);
    for (const p of e.points) lines.push(`- ${p}`);
  }
  lines.push("", "## Education");
  for (const e of education) lines.push(`- ${e.degree}, ${e.school}, ${e.place} (${e.period}). ${e.detail}`);
  lines.push("", "## Projects");
  for (const p of projects) lines.push(`- ${p.title}: ${p.description} Tech: ${p.tech.join(", ")}.`);
  lines.push("", "## Skills");
  for (const s of skills) lines.push(`- ${s.group}: ${s.items.join(", ")}`);
  lines.push(`- Relevant coursework: ${coursework.join(", ")}`);
  lines.push(`- Areas of interest: ${interests.join(", ")}`);
  lines.push("- Soft skills: Problem solving, self-learning, research & development, self-motivation");
  lines.push("", "## Publications");
  for (const p of publications) lines.push(`- "${p.title}", ${p.venue}, ${p.year}. Authors: ${p.authors}. DOI: ${p.doi}`);
  lines.push("", "## Awards, training & certifications");
  for (const a of awards) lines.push(`- ${a.title}, ${a.org} (${a.date}): ${a.description}`);
  lines.push(`- Certifications: ${certifications.join(", ")}`);
  return lines.join("\n");
}
