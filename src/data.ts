import { Project, Experience, Education, SkillCategory } from "./types";

export const CV_DATA = {
  name: "Umar Farooq",
  title: "Full-Stack Software Engineer & E-Commerce Expert",
  contact: {
    phone: "+92 315 5398228",
    email: "raifarooq7860786@gmail.com",
    location: "Faisalabad, Pakistan",
    linkedin: "https://linkedin.com/in/raifarooq", // standard style
    github: "https://github.com/raifarooq",
    portfolio: "https://umarfarooq.dev"
  },
  summary: `Results-driven Full-Stack Software Engineer specializing in the MERN stack, Next.js, and Python. Proven track record of architecting and managing high-traffic enterprise e-commerce platforms, including custom Shopify integrations and complex automated backend workflows. Adept at leveraging modern cloud infrastructure and CI/CD pipelines to deliver secure, scalable, and highly optimized digital experiences.`,
  
  education: [
    {
      degree: "BS Software Engineering",
      institution: "FAST NUCES, Faisalabad",
      location: "Faisalabad, Pakistan",
      duration: "2021 – 2025",
      details: [
        "Graduated with a comprehensive understanding of software development life cycles (SDLC), full-stack web development, and large-scale system architecture.",
        "Excelled in Data Structures, Database Design, Object-Oriented Programming (OOP), and Software Engineering Methodologies.",
        "Actively led leadership societies and technical community programs within the campus."
      ]
    }
  ] as Education[],

  experiences: [
    {
      id: "nishat-mills",
      company: "Nishat Mills",
      role: "Software Engineer / Shopify Officer",
      location: "Faisalabad, Pakistan (Covers Nishat Linen, Nishat FPS, Nishat Boutique)",
      duration: "April 2026 – Present",
      description: [
        "Manage, maintain, and iteratively optimize the digital storefronts and high-traffic e-commerce platforms for multiple enterprise Nishat brands.",
        "Handle standard full-stack activities (frontend & backend operations) with special focus on the integration, customization, and management of specialized Shopify applications.",
        "Ensure seamless online checkout processes, minimize cart abandonment rates, and strictly maintain system security, web performance, and CDN delivery."
      ],
      technologies: ["React.js", "Node.js", "Shopify API", "Liquid", "Express.js", "REST APIs"]
    }
  ] as Experience[],

  projects: [
    {
      id: "solar-sharing",
      title: "Automated Solar Electricity Sharing (Final Year Project)",
      description: "Engineered a secure, highly scalable mobile platform to automate peer-to-peer solar energy distribution among domestic consumers, supporting sustainable and decentralized grids.",
      technologies: ["Java", "Python", "React Native", "REST APIs", "AWS"],
      contributions: [
        "Architected a robust serverless backend on AWS utilizing Python to process real-time electricity distribution logs.",
        "Implemented secure JWT communication and RESTful APIs connecting IoT-style simulation nodes with a cellular mobile controller.",
        "Built a beautiful, real-time energy tracking dashboard in React Native for immediate tracking of generated vs. traded load."
      ],
      githubLink: "https://github.com/raifarooq/solar-electricity-sharing",
      date: "Aug 2024 – May 2025"
    },
    {
      id: "pumagas",
      title: "E-Commerce Website for Pumagas",
      description: "Architected and fully deployed a custom full-stack enterprise e-commerce platform for Pumagas (pumagas.com.pk) featuring dynamic listings and bulletproof payment flows.",
      technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "CI/CD", "Docker"],
      contributions: [
        "Constructed a high-performance shopping cart engine and integrated security-hardened transaction pipelines with local payment systems.",
        "Streamlined operational deployments by configuring custom Git-based CI/CD workflows and wrapping services in Docker container capsules.",
        "Enhanced product search indexing speeds significantly, resulting in much faster average page loads and a lightweight user session."
      ],
      liveLink: "https://pumagas.com.pk",
      githubLink: "https://github.com/raifarooq/pumagas-ecommerce",
      date: "Jan 2025 – Feb 2025"
    },
    {
      id: "llm-annotation",
      title: "Dataset Annotation Using LLM",
      description: "Developed and optimized an automated dataset annotation pipeline using industry-leading large language model endpoints, maximizing raw document ingestion pipelines.",
      technologies: ["Python", "LLM APIs", "Git", "GitHub"],
      contributions: [
        "Wrote an executive pipeline processing thousands of loose text fragments, organizing metadata into clean parquet schemas.",
        "Accelerated standard indexing cycles and drastically reduced semantic classification labor overhead for downstream ML models.",
        "Leveraged structured output constraints (JSON/Pydantic schemas) to guarantee data validation standards."
      ],
      githubLink: "https://github.com/raifarooq/llm-dataset-annotation",
      date: "Feb 2025"
    },
    {
      id: "weather-llm",
      title: "Electricity Weather Analysis with LLM",
      description: "Designed a predictive analytics model that correlates complex weather patterns with localized regional electricity consumption metrics.",
      technologies: ["Python", "LLM Models", "Git", "GitHub"],
      contributions: [
        "Processed extensive historical meteorological archives juxtaposed with electricity grid telemetry data.",
        "Integrated LLM reasoning capabilities to generate automated forecasting reports highlighting seasonal grid load peaks.",
        "Formulated insightful dashboards that allow grid managers to predict storm impact and adjust reserves dynamically."
      ],
      githubLink: "https://github.com/raifarooq/weather-electricity-analysis-llm",
      date: "Mar 2025"
    },
    {
      id: "arabic-dictionary",
      title: "Arabic to Persian and Urdu Dictionary",
      description: "Developed an intuitive, highly optimized offline-capable multilingual dictionary focused on high-precision translations and semantic mappings.",
      technologies: ["Java", "LLM APIs", "JDBC", "OOP"],
      contributions: [
        "Crafted a neat structural schema using clean OOP principles in Java and designed highly direct SQL queries.",
        "Integrated JDBC drivers for lightning-fast dictionary word search retrievals to keep UI responsiveness under 15ms.",
        "Layered custom search matching algorithms capable of handling standard typos and letter vocalizations beautifully."
      ],
      githubLink: "https://github.com/raifarooq/multilingual-dictionary",
      date: "Aug 2024 – Jan 2025"
    }
  ] as Project[],

  skills: [
    {
      category: "Programming Languages",
      skills: ["Python", "Java", "C", "C++", "C#", "R", "TypeScript", "JavaScript", "SQL"]
    },
    {
      category: "Web Development",
      skills: [
        "React.js", "Next.js", "Node.js", "Express.js", "FastAPI", 
        "Django", "Shopify Liquid", "HTML5 & Tailwind CSS", "Responsive Design"
      ]
    },
    {
      category: "Database & Backend Systems",
      skills: ["PostgreSQL", "MongoDB", "RDBMS Layouts", "Database Design", "JDBC Connections", "REST API Development"]
    },
    {
      category: "Tools & Architectures",
      skills: ["Git / GitHub", "Docker Containers", "Plaid & Dwolla integration", "Appwrite services", "AWS cloud", "CI/CD Pipelines"]
    },
    {
      category: "AI & Modern Pipelines",
      skills: ["LLM API Implementations", "Dataset Structuring", "Structured Data Validation", "Copilot Engineering"]
    },
    {
      category: "Professional & Management",
      skills: ["Agile/Scrum", "Problem Solving", "Team Leadership", "Society Event Management", "Technical Writing"]
    }
  ] as SkillCategory[],

  volunteers: [
    {
      role: "Co-Head",
      society: "Security Society & Event Management Society",
      duration: "2021 – 2024",
      details: [
        "Actively led, ran, and organized cybersecurity workshops, guest speaker modules, and technical meetups across the FAST NUCES campus.",
        "Collaborated closely with inter-departmental directors and corporate sponsors to coordinate complex technical events and streamline registrations."
      ]
    }
  ],

  languages: [
    { name: "English", level: "Professional Working Proficiency" },
    { name: "Urdu", level: "Native / Bilingual" },
    { name: "Punjabi", level: "Native / Bilingual" }
  ]
};
