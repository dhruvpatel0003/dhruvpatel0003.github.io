const PORTFOLIO_DATA = {
  "profile": {
    "name": "Dhruv Patel",
    "title": "Software Engineer • AI Systems & Product Engineering",
    "location": "Hoboken, NJ",
    "email": "dhruvpatel150203@gmail.com",
    "phone": "551-289-6351",
    "bio": "Software Engineer and M.S. Software Engineering student at Stevens Institute of Technology, with experience at S&P Global. I build full-stack applications, AI-assisted systems, and products grounded in software engineering practices.",
    "resumeUrl": "resume.pdf",
    "socials": [
      {
        "name": "GitHub",
        "url": "https://github.com/dhruvpatel0003",
        "icon": "fa-brands fa-github"
      },
      {
        "name": "LinkedIn",
        "url": "https://www.linkedin.com/in/dhruv-patel-4033a0255/",
        "icon": "fa-brands fa-linkedin"
      },
      {
        "name": "Email",
        "url": "mailto:dhruvpatel150203@gmail.com",
        "icon": "fa-solid fa-envelope"
      }
    ]
  },
  "projects": [
    {
      "id": "chatcollab",
      "title": "ChatCollab — Local Human–AI Team Collaboration",
      "period": "Oct 2026",
      "role": "Research & Local Prototype Planning",
      "category": "Software Project",
      "status": "Local adaptation planned",
      "description": "Exploring a local adaptation of the ChatCollab human–AI software-team framework, where role-based AI agents collaborate with people on software tasks. Proposed prototype uses Ollama, a Python event orchestrator and a Streamlit interaction timeline, with optional Slack integration and collaboration analysis.",
      "tech": [
        "Ollama",
        "Python",
        "Multi-Agent Systems",
        "Streamlit",
        "Human–AI Collaboration"
      ],
      "github": "https://github.com/dhruvpatel0003/ssw625-ChatCollab",
      "lifecycle": [
        {
          "name": "Review Original ChatCollab Framework",
          "status": "completed"
        },
        {
          "name": "Local Prototype Requirements",
          "status": "completed"
        },
        {
          "name": "Architecture & Agent Roles",
          "status": "completed"
        },
        {
          "name": "Ollama & Orchestration Implementation",
          "status": "completed"
        },
        {
          "name": "Collaboration Analysis & Testing",
          "status": "completed"
        },
        {
          "name": "Demo & Evaluation",
          "status": "completed"
        }
      ]
    },
    {
      "id": "agentic-paper-trader",
      "title": "Agentic Paper Trader",
      "period": "Sep 2026 – Present",
      "role": "Full-Stack Developer & System Design Contributor",
      "category": "Software Project",
      "status": "In development",
      "description": "AI-powered paper-trading platform generating BUY/SELL/HOLD proposals from technical indicators and structured LLM outputs, with deterministic risk checks, human approval, audit history and an emergency kill switch.",
      "tech": [
        "Next.js",
        "FastAPI",
        "PostgreSQL",
        "Celery",
        "Redis",
        "LLM APIs",
        "Alpaca Paper API"
      ],
      "github": "https://github.com/sandhya1631/agentic-paper-trader",
      "demo": "",
      "figma": {
        "url": "https://www.figma.com/design/Kqvkhdyba8CkbC9XTzaKDi/AgenticPaperTrader?node-id=22-7782&t=P4kVa2erPsRlR7Yk-1",
        "screenshots": [
          {
            "src": "assets/images/agentic-dashboard.png",
            "alt": "Agentic Paper Trader portfolio dashboard"
          }
        ],
        "note": "AI-assisted desktop prototype created using Figma Agent; requirements translated into operator workflows and interface screens."
      },
      "lifecycle": [
        {
          "name": "Requirements & Scope",
          "status": "completed"
        },
        {
          "name": "System Architecture",
          "status": "completed"
        },
        {
          "name": "Figma Prototype",
          "status": "completed"
        },
        {
          "name": "Implementation",
          "status": "completed"
        },
        {
          "name": "Testing & Validation",
          "status": "completed"
        },
        {
          "name": "Release & Evaluation(local + Web)",
          "status": "completed"
        }
      ]
    },
    {
      "id": "template-maker",
      "title": "DADU Templates",
      "period": "Dec 2026 – Present",
      "role": "Independent Developer & System Designer",
      "category": "Product Engineering",
      "status": "Initial local workflow implemented; editor in development",
      "description": "Developing a local-first poster application for Acorn Bakers and BONNY. The initial workflow supports Gujarati poster preview, PNG export, template-image upload, and spreadsheet content import. Configurable text placement, brand profiles, and optional local or API-based AI assistance are being extended.",
      "tech": [
        "C#",
        ".NET",
        "Figma",
        "Gujarati Content Rendering",
        "Spreadsheet Import",
        "PNG Export"
      ],
      "github": "",
      "demo": "",
      "lifecycle": [
        {
          "name": "Discovery & Requirements",
          "status": "completed"
        },
        {
          "name": "Initial Preview & PNG Export",
          "status": "completed"
        },
        {
          "name": "Template Upload & Content Import",
          "status": "completed"
        },
        {
          "name": "Text Placement & Brand Profiles",
          "status": "completed"
        },
        {
          "name": "Optional Local / API AI Integration",
          "status": "completed"
        },
        {
          "name": "End-to-End Testing & Release",
          "status": "completed"
        }
      ]
    },
    {
      "id": "bakery-erp",
      "title": "Acorn Bakers ERP & Website",
      "period": "2026 – Present",
      "role": "Business Analysis & Requirements Engineering",
      "category": "Requirements & System Design",
      "status": "Documentation & design; implementation planned",
      "description": "Documenting current workflows for a family bakery in Mansa, Gujarat, and preparing a public website and internal operations application. Scope covers production, inventory, purchasing, and reporting. Work includes requirements specifications, workflow diagrams, data and API designs, implementation planning, and validation criteria. POS and franchise features are outside the current implementation scope.",
      "tech": [
        "Business Analysis",
        "Requirements Engineering",
        "Workflow Modeling",
        "Data Modeling",
        "API Design",
        "System Design"
      ],
      "github": "",
      "demo": "",
      "lifecycle": [
        {
          "name": "Business Discovery & Scope Baseline",
          "status": "completed"
        },
        {
          "name": "Requirements Documentation & Review",
          "status": "in-progress"
        },
        {
          "name": "Workflow, Data & API Design Review",
          "status": "in-progress"
        },
        {
          "name": "Implementation Planning",
          "status": "in-progress"
        },
        {
          "name": "Implementation",
          "status": "not-started"
        },
        {
          "name": "Testing & Operational Pilot",
          "status": "not-started"
        }
      ]
    }
  ],
  "research": [
    {
      "title": "SpecMine: Specification Completeness & Verifiability",
      "kind": "Empirical Software Engineering Research",
      "status": "Ongoing",
      "description": "Studying whether completeness, verifiability and unresolved information in software specifications are associated with smoother spec-to-code implementation using the SpecMine dataset. Association is being investigated, not assumed.",
      "topics": [
        "SpecMine",
        "Requirements Quality",
        "Pull Requests",
        "Empirical Analysis"
      ],
      "url": ""
    },
    {
      "title": "Ariane 5 — Systems Engineering Failure Analysis",
      "kind": "Course Case Study",
      "status": "Coursework",
      "description": "Systems engineering analysis of the Ariane 5 failure, including stakeholders, context and external systems, requirements development, verification, validation and corrective planning.",
      "topics": [
        "Systems Engineering",
        "RD/VER/VAL",
        "Failure Analysis"
      ],
      "url": ""
    },
    {
      "title": "Verification vs. Validation — System Integration Individual Study",
      "kind": "Academic Case Study",
      "status": "In progress",
      "description": "Examining the distinction between building a system according to its specifications (verification) and ensuring it meets stakeholder needs (validation), including the risks of conflating the two.",
      "topics": [
        "Verification",
        "Validation",
        "Systems Thinking"
      ],
      "url": ""
    }
  ],
  "skills": [
    {
      "category": "Languages",
      "items": [
        "Python",
        "JavaScript",
        "TypeScript",
        "SQL",
        "C#",
        "Dart",
        "HTML/CSS"
      ]
    },
    {
      "category": "Frameworks",
      "items": [
        "React",
        "Next.js",
        "Node.js",
        "Express",
        "FastAPI",
        "Flutter",
        ".NET"
      ]
    },
    {
      "category": "Data & Storage",
      "items": [
        "PostgreSQL",
        "MongoDB",
        "SQL Server",
        "Firebase",
        "Supabase",
        "Redis"
      ]
    },
    {
      "category": "Tools & Practices",
      "items": [
        "Docker",
        "Git",
        "GitHub Actions",
        "REST APIs",
        "Prometheus",
        "Grafana",
        "Celery",
        "Figma",
        "Ollama",
        "Claude"
      ]
    }
  ],
  "experience": [
    {
      "role": "Software Engineer",
      "company": "S&P Global",
      "location": "Ahmedabad, India",
      "period": "Jul 2024 – Aug 2025",
      "highlights": [
        "Developed reusable React micro-frontend components across internal applications.",
        "Collaborated with backend and QA teams on API contracts, state management and production issue resolution.",
        "Participated in Agile sprints, requirements discussions, code reviews and incremental delivery."
      ]
    },
    {
      "role": "Software Engineer Intern",
      "company": "S&P Global",
      "location": "Ahmedabad, India",
      "period": "Jan 2024 – Jun 2024",
      "highlights": [
        "Supported frontend and .NET API development using internal visualization tools.",
        "Optimized SQL queries and stored procedures in Microsoft SQL Server.",
        "Participated in debugging, code reviews and Agile development."
      ]
    }
  ],
  "education": [
    {
      "school": "Stevens Institute of Technology",
      "location": "Hoboken, NJ",
      "degree": "M.S. in Software Engineering",
      "period": "Expected May 2027",
      "grade": "CGPA: 3.6 / 4.0"
    },
    {
      "school": "Ahmedabad University",
      "location": "Ahmedabad, India",
      "degree": "B.Tech. in Computer Science and Engineering",
      "period": "May 2024",
      "grade": "CGPA: 3.0 / 4.0"
    }
  ]
};
