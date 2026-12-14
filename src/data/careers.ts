import type { JobListing } from "@/types";

export const careersConfig = {
  eyebrow: "Careers at CodeBridge Solutions",
  heading: "Grow Your Skills. Build Real Projects.",
  intro:
    "We believe strong software engineers and designers grow fastest when they work on well-structured codebases, receive constructive code reviews, and solve real business problems.",
  whyWorkWithUs: [
    {
      title: "Practical Engineering Culture",
      description:
        "Work directly with clean TypeScript, React, Spring Boot, Flutter, and relational database architectures instead of legacy copy-paste work.",
    },
    {
      title: "Thoughtful Code & Design Reviews",
      description:
        "Every pull request and interface prototype is reviewed for readability, accessibility, edge-case handling, and maintainability.",
    },
    {
      title: "Remote-Friendly Collaboration",
      description:
        "Structured async documentation paired with focused sync check-ins so you have uninterrupted time for deep engineering work.",
    },
    {
      title: "Exposure to Full Product Lifecycles",
      description:
        "See how requirements turn into wireframes, APIs, tests, and production deployments—not just isolated tickets.",
    },
  ],
  learningAndDevelopment: [
    "Hands-on mentorship during structured code reviews and architecture walkthroughs.",
    "Exposure to modern QA practices: automated testing, accessibility checks, and performance profiling.",
    "Clear documentation standards so you learn how production teams communicate technical decisions.",
  ],
  internshipPolicy: {
    heading: "Internship Opportunities & Honest Conditions",
    summary:
      "We occasionally open structured project-based internships for students and early-career builders who want mentored exposure to real engineering workflows.",
    conditions: [
      "Selection is merit-based: we review your portfolio, GitHub repositories, or a short practical technical exercise followed by a conversation.",
      "Internships are designed for mutual learning and contribution—we do not sell training programs, and we do not promise or guarantee full-time employment upon completion.",
      "Where full-time roles open up, interns who demonstrate strong ownership and engineering growth are welcome to apply through our standard evaluation.",
      "Compensation, duration, remote expectations, and mentorship scope are shared transparently in writing before any offer is accepted.",
    ],
  },
  applicationProcess: [
    {
      step: "01",
      title: "Application Review",
      detail:
        "Share your background, skills, portfolio or GitHub links, and resume via our application form.",
    },
    {
      step: "02",
      title: "Introductory Conversation",
      detail:
        "A brief discussion about your interests, availability, and the kind of problems you enjoy solving.",
    },
    {
      step: "03",
      title: "Practical Technical Exercise",
      detail:
        "A focused, realistic coding or design task—or walkthrough of an existing project you built.",
    },
    {
      step: "04",
      title: "Final Decision & Clear Terms",
      detail:
        "Honest feedback and a clear written summary of role scope, expectations, and next steps.",
    },
  ],
  faqs: [
    {
      question: "Do internships guarantee a full-time job or paid certificate?",
      answer:
        "No. CodeBridge Solutions does not guarantee employment after an internship, nor do we issue certificates as a paid service. Internships are evaluated on real engineering collaboration, and any future full-time offer depends on open team needs and performance.",
    },
    {
      question: "Can I submit a general application if my exact role is not listed?",
      answer:
        "Yes. Select 'General Talent / Future Openings' in the application form and tell us about the stack or design areas you specialize in.",
    },
    {
      question: "What do you look for in junior candidates or interns?",
      answer:
        "Clear fundamentals, curiosity, clean personal or academic projects you can explain thoroughly, and willingness to take feedback on code quality and usability.",
    },
  ],
};

export const jobListings: JobListing[] = [
  {
    id: "frontend-react-developer",
    title: "Frontend Developer (React & TypeScript)",
    type: "Full-Time",
    location: "Remote (Configurable)",
    department: "Engineering",
    summary:
      "Build accessible, responsive web applications and marketing platforms using React, TypeScript, Tailwind CSS, and modern testing tools.",
    responsibilities: [
      "Implement reusable UI components with semantic HTML and WCAG 2.2 AA accessibility.",
      "Integrate REST APIs and form validation schemas using React Hook Form and Zod.",
      "Collaborate closely with designers to preserve layout hierarchy across mobile and desktop viewports.",
    ],
    requirements: [
      "Strong command of React, TypeScript, modern CSS (Grid/Flexbox), and Git workflows.",
      "Attention to typography, spacing, responsiveness, and browser debugging.",
      "Experience writing clean unit or end-to-end tests is a plus.",
    ],
    isConfigured: true,
  },
  {
    id: "backend-java-spring-developer",
    title: "Backend Developer (Java / Spring Boot)",
    type: "Full-Time",
    location: "Remote (Configurable)",
    department: "Engineering",
    summary:
      "Design and maintain secure REST APIs, relational data models, and business logic for custom software and ERP platforms.",
    responsibilities: [
      "Build modular Spring Boot services backed by PostgreSQL or MySQL.",
      "Implement role-based access controls, validation, and structured error handling.",
      "Write integration tests and clear API documentation for frontend teams.",
    ],
    requirements: [
      "Solid experience with Java, Spring Boot, SQL schema design, and REST API conventions.",
      "Understanding of authentication, pagination, and transactional integrity.",
      "Familiarity with Docker and CI/CD pipelines.",
    ],
    isConfigured: true,
  },
  {
    id: "software-engineering-intern",
    title: "Software Engineering Intern (Web / Mobile)",
    type: "Internship",
    location: "Remote (Configurable)",
    department: "Engineering",
    summary:
      "A mentored project-based internship for final-year students or recent graduates interested in React, Node.js, Spring Boot, or Flutter.",
    responsibilities: [
      "Contribute to scoped frontend components, API endpoints, or QA test suites under senior review.",
      "Participate in sprint standups, code reviews, and technical documentation.",
      "Learn production workflows including Git branching, responsive QA, and accessibility basics.",
    ],
    requirements: [
      "Foundational knowledge of HTML/CSS/JavaScript or Java/Dart from coursework or personal projects.",
      "Public GitHub projects or live demos demonstrating initiative and problem-solving.",
      "Consistent weekly availability communicated upfront.",
    ],
    isConfigured: true,
  },
];
