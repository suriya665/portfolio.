/* ============================================================================
   P. Suriya Priya — Editable Portfolio Configuration
   Edit any field here for permanent deployment, OR use the in-browser
   upload/edit controls (saved automatically to localStorage).
   ============================================================================ */

window.DEFAULT_PORTFOLIO_DATA = {
  profile: {
    name: "P. Suriya Priya",
    initials: "SP",
    degree: "B.Tech – Information Technology",
    college: "Tagore Engineering College",
    headline: "Aspiring Full Stack Developer",
    roles: [
      "Full Stack Developer",
      "Programmer",
      "Tech Enthusiast"
    ],
    intro: "I'm a passionate Information Technology student who loves coding, exploring new technologies and building creative digital experiences.",
    goal: "To become a skilled Full Stack Developer.",
    /* Optional static file paths once you copy your real files into /assets:
       e.g. "assets/profile-hero.jpg" and "assets/profile-about.jpg".
       Leave as "" to use the built-in browser photo uploader. */
    heroPhoto: "assets/profile-hero.jpeg",
    aboutPhoto: "assets/profile-hero.jpeg",
    resumeFile: "" // e.g. "assets/resume.pdf"
  },

  contact: {
    phone: "6381173257",
    email: "suriyapriyap22@gmail.com",
    linkedin: "https://www.linkedin.com/feed/",
    github: "https://github.com/suriya665",
    instagram: "",
    twitter: "",
    location: "India · Open to Internships & Opportunities",
    isPlaceholder: false
  },

  languages: [
    {
      id: "lang-cpp",
      name: "C++",
      badge: "C++",
      summary: "Structured programming, data structures fundamentals, logic building, and efficient problem solving.",
      tags: ["OOP", "Problem Solving", "Core Language"],
      /* Do NOT invent proficiency percentages — leave null until you set your own */
      levelLabel: "Editable · Set Your Level",
      levelPercent: null
    },
    {
      id: "lang-python",
      name: "Python",
      badge: "Py",
      summary: "Clean, readable scripting, algorithmic thinking, automation, and backend development exploration.",
      tags: ["Clean Syntax", "Logic Building", "Versatile"],
      levelLabel: "Editable · Set Your Level",
      levelPercent: null
    },
    {
      id: "lang-java",
      name: "Java",
      badge: "Java",
      summary: "Object-oriented application design, strong typing, and enterprise-ready programming foundations.",
      tags: ["OOP", "Structured", "Backend Foundations"],
      levelLabel: "Editable · Set Your Level",
      levelPercent: null
    }
  ],

  technicalInterests: [
    {
      id: "tech-fullstack",
      name: "Full Stack Development",
      badge: "FS",
      summary: "Bringing together user interfaces, server logic, and databases to craft complete web applications.",
      levelLabel: "Core Focus Area",
      levelPercent: null
    },
    {
      id: "tech-frontend",
      name: "Frontend Development",
      badge: "UI",
      summary: "Designing responsive, accessible, and engaging interfaces that feel crisp on every screen size.",
      levelLabel: "Active Interest",
      levelPercent: null
    },
    {
      id: "tech-backend",
      name: "Backend Development",
      badge: "API",
      summary: "Exploring APIs, server-side architecture, authentication flows, and reliable data handling.",
      levelLabel: "Active Interest",
      levelPercent: null
    },
    {
      id: "tech-webapp",
      name: "Web Application Development",
      badge: "Web",
      summary: "Building modern, interactive web experiences designed around real-world user needs.",
      levelLabel: "Active Interest",
      levelPercent: null
    },
    {
      id: "tech-ps",
      name: "Problem Solving",
      badge: "PS",
      summary: "Breaking complex challenges into clean, logical, step-by-step solutions through code.",
      levelLabel: "Continuous Practice",
      levelPercent: null
    },
    {
      id: "tech-oop",
      name: "Object-Oriented Programming",
      badge: "OOP",
      summary: "Writing modular, maintainable, and reusable software using classes, encapsulation, and abstraction.",
      levelLabel: "Core Foundation",
      levelPercent: null
    }
  ],

  /* Education Timeline — B.Tech IT only (no 12th standard qualifications included) */
  education: [
    {
      id: "edu-btech",
      degree: "B.Tech – Information Technology",
      institution: "Tagore Engineering College",
      period: "Editable · e.g. 2023 – 2027",
      status: "Current Degree",
      primary: true,
      image: "assets/education-college.jpeg",
      description: "Pursuing a Bachelor of Technology in Information Technology, building a strong foundation in programming languages (C++, Python, Java), object-oriented programming, problem solving, and full stack web development.",
      highlights: [
        "C++ / Python / Java",
        "Object-Oriented Programming",
        "Web & Software Development",
        "Problem Solving"
      ]
    },
    {
      id: "edu-milestone",
      degree: "Add Academic Milestone / Elective Focus",
      institution: "Tagore Engineering College (Editable Placeholder)",
      period: "Editable Date",
      status: "Optional Placeholder",
      primary: false,
      description: "Use the 'Add Milestone' button to highlight notable coursework, mini-project semesters, academic honors, or specialized IT tracks as you progress through your degree.",
      highlights: ["Editable Entry"]
    }
  ],

  /* Projects — Clearly marked editable templates (no invented completed projects) */
  projects: [
    {
      id: "proj-tpl-1",
      title: "[Placeholder] Full Stack Web Application",
      category: "Full Stack",
      description: "Replace this editable template with your own full stack project — describe the problem it solves, key features you built, and what you learned along the way.",
      technologies: ["HTML", "CSS", "JavaScript", "Editable Stack"],
      githubUrl: "",
      liveUrl: "",
      screenshot: "",
      isPlaceholder: true
    },
    {
      id: "proj-tpl-2",
      title: "[Placeholder] Responsive Frontend Experience",
      category: "Frontend",
      description: "Showcase a creative web interface, landing page, or interactive UI you design. Upload a crisp screenshot and attach your repository link when ready.",
      technologies: ["UI Design", "Responsive Layout", "JavaScript"],
      githubUrl: "",
      liveUrl: "",
      screenshot: "",
      isPlaceholder: true
    },
    {
      id: "proj-tpl-3",
      title: "[Placeholder] Core Programming Project",
      category: "Core Programming",
      description: "Highlight a C++, Python, or Java project demonstrating object-oriented programming, logic building, or real-world problem solving.",
      technologies: ["C++", "Python", "Java"],
      githubUrl: "",
      liveUrl: "",
      screenshot: "",
      isPlaceholder: true
    }
  ],

  /* Certifications, Workshops, Achievements & Technical Events — Editable Placeholders */
  credentials: [
    {
      id: "cred-cert-1",
      section: "certifications",
      title: "[Placeholder] Add Certification Title",
      issuer: "Issuing Platform / Organization",
      date: "Month Year (Editable)",
      description: "Click 'Edit' or 'Add Entry' to upload your certificate image, issuer details, and verification link.",
      link: "",
      image: "",
      isPlaceholder: true
    },
    {
      id: "cred-work-1",
      section: "workshops",
      title: "[Placeholder] Add Workshop Title",
      issuer: "College / Organizer Name",
      date: "Month Year (Editable)",
      description: "Document hands-on workshops, bootcamps, or technical training sessions you attend.",
      link: "",
      image: "",
      isPlaceholder: true
    },
    {
      id: "cred-ach-1",
      section: "achievements",
      title: "[Placeholder] Add Achievement",
      issuer: "Event / Competition / Institution",
      date: "Month Year (Editable)",
      description: "Showcase hackathon honors, coding milestones, awards, or academic recognitions here.",
      link: "",
      image: "",
      isPlaceholder: true
    },
    {
      id: "cred-evt-1",
      section: "events",
      title: "[Placeholder] Add Technical Event",
      issuer: "Symposium / Club / Community",
      date: "Month Year (Editable)",
      description: "Upload participation certificates or photos from symposiums, paper presentations, and tech events.",
      link: "",
      image: "",
      isPlaceholder: true
    }
  ],

  interests: [
    {
      num: "01",
      title: "Full Stack Development",
      description: "My primary career goal — understanding every layer of a modern web application, from intuitive interfaces and responsive layouts to robust backend APIs and data models.",
      tags: ["End-to-End Architecture", "Frontend + Backend", "Scalable Apps"],
      featured: true
    },
    {
      num: "02",
      title: "Coding",
      description: "I genuinely enjoy writing clean, logical code across C++, Python, and Java — turning ideas into working programs and sharpening my problem-solving mindset every day.",
      tags: ["C++", "Python", "Java"]
    },
    {
      num: "03",
      title: "Learning New Technologies",
      description: "Technology evolves quickly, and staying curious excites me. I love exploring new frameworks, developer tools, and best practices that expand what I can build.",
      tags: ["Curiosity", "Modern Tools", "Growth Mindset"]
    },
    {
      num: "04",
      title: "Software Development",
      description: "Beyond writing isolated snippets, I am fascinated by the craft of engineering dependable, maintainable, user-focused software that solves genuine problems.",
      tags: ["Clean Code", "OOP Design", "Engineering Craft"]
    },
    {
      num: "05",
      title: "Building Creative Applications",
      description: "Blending technical logic with thoughtful visual design to create digital experiences that feel engaging, effortless, and memorable.",
      tags: ["Creative UI", "Interactive Web", "Digital Experiences"]
    }
  ]
};
