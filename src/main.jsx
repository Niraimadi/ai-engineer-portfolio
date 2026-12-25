import React from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowUpRight, ArrowDownToLine, Github, Linkedin, Menu, X, BrainCircuit, Database, Workflow, Cloud, Code2, ExternalLink, Award, ChevronRight } from 'lucide-react';
import './styles.css';

const CREDLY_PROFILE_URL = 'https://www.credly.com/users/niraimadi-s.649d6d66/badges/credly';
const RESUME_URL = `${import.meta.env.BASE_URL}Niraimadi_S_AI_Engineer_Resume.pdf`;
const PROFILE_PHOTO_URL = `${import.meta.env.BASE_URL}images/profile.jpeg`;
const COLLEGE_LOGO_URL = `${import.meta.env.BASE_URL}images/svce.jpg`;

const companyLogos = {
  capgemini: `${import.meta.env.BASE_URL}images/capgemini-invent.png`,
  ltimindtree: `${import.meta.env.BASE_URL}images/ltimindtree.svg`,
  cmt: `${import.meta.env.BASE_URL}images/cmt.svg`,
};

const projects = [
  {
    number: '01', company: 'Capgemini Invent', category: 'RETAIL & COMPLIANCE · DOCUMENT INTELLIGENCE', title: 'Legal compliance document intelligence',
    summary: 'A multi-stage AI workflow that turns vendor test-report documents into structured information for compliance review.',
    problem: 'Reviewing large volumes of vendor reports involves repetitive document handling, information extraction and validation against compliance requirements.',
    approach: 'Built Python ingestion and processing workflows across Azure services, then contributed to a multi-agent document intelligence pipeline for classification, product-detail extraction, summarisation and test-section extraction. Connected structured outputs to regulatory validation and human-review workflows, with prompt iteration, evaluation datasets and production monitoring.',
    impact: 'Supports a high-volume enterprise compliance workflow, with observability practices that improve visibility into AI workflow execution and production behaviour.',
    stack: ['Python', 'Azure AI Foundry', 'LangChain', 'LangGraph', 'Azure Cosmos DB', 'Blob Storage', 'LLM Evaluation', 'OpenTelemetry'],
  },
  {
    number: '02', company: 'LTIMindtree', category: 'INSURANCE · AGENTIC AI', title: 'Policy automation with Agentic RAG',
    summary: 'An agentic workflow to assist policy creation and automate structured policy updates.',
    problem: 'Policy-related updates required repeated manual steps and coordination between retrieval, decision logic and structured data changes.',
    approach: 'Designed an Agentic RAG workflow with LangGraph to coordinate retrieval and policy-generation steps. Integrated XML updates and caching to improve response efficiency and make repeated policy operations more consistent.',
    impact: 'Contributed to a reported 50% reduction in manual effort for the policy automation workflow.',
    stack: ['Python', 'LangGraph', 'LangChain', 'RAG', 'XML', 'Caching'],
  },
  {
    number: '03', company: 'LTIMindtree', category: 'ENTERPRISE KNOWLEDGE MANAGEMENT', title: 'Document Assistant with RAG',
    summary: 'A conversational assistant that helps users retrieve relevant information from enterprise documents.',
    problem: 'Finding precise answers across large document collections can be time-consuming and often requires users to manually locate and interpret source material.',
    approach: 'Implemented document ingestion, preprocessing, chunking and embedding generation, followed by vector-based retrieval and LLM response generation. Worked with vector stores to retrieve relevant context and ground answers in the source documents.',
    impact: 'Improved query experience and retrieval performance, with approximately 25% improvement reported in the project.',
    stack: ['Python', 'LangChain', 'LlamaIndex', 'Qdrant', 'Vector Search', 'LLMs'],
  },
];

const coreAreas = [
  { icon: BrainCircuit, title: 'Generative AI & LLM Applications', description: 'Knowledge-grounded applications, document intelligence, prompt design, structured information extraction and systematic model evaluation.' },
  { icon: Workflow, title: 'Agentic AI & Multi-Agent Systems', description: 'Multi-agent orchestration, tool integration, human-in-the-loop processes and intelligent workflow automation.' },
  { icon: Code2, title: 'AI-Powered Backend Engineering', description: 'Backend architecture, API development, enterprise integrations, asynchronous processing and workflow automation.' },
  { icon: Database, title: 'Data Engineering & Knowledge Systems', description: 'Data ingestion, document processing, knowledge representation, semantic retrieval and structured data systems.' },
  { icon: Cloud, title: 'Cloud, Deployment & AI Reliability', description: 'Cloud deployment, application monitoring, AI quality evaluation, operational visibility and production support.' },
];

const skills = [
  { icon: BrainCircuit, title: 'Generative & Agentic AI', items: 'LLMs · RAG · Agentic RAG · Prompt Engineering · LangChain · LangGraph · LlamaIndex · LLM Evaluation' },
  { icon: Workflow, title: 'Engineering & Data', items: 'Python · SQL · REST APIs · ETL / Data Pipelines · Async Processing · Microservices' },
  { icon: Database, title: 'Data & Vector Stores', items: 'Azure Cosmos DB · Qdrant · PostgreSQL · MongoDB · Neo4j · Vector Databases' },
  { icon: Cloud, title: 'Cloud & Observability', items: 'Azure AI Foundry · Azure AI Services · Azure Blob Storage · AWS Bedrock · OpenTelemetry · Application Insights' },
  { icon: Code2, title: 'Software Development', items: 'Java · Spring Boot · Angular · JavaScript · TypeScript · Docker · Git' },
];

function Header() {
  const [open, setOpen] = React.useState(false);
  React.useEffect(() => {
    const closeOnEscape = event => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, []);
  const links = [['About', '#about'], ['Projects', '#work'], ['Experience', '#experience'], ['Skills', '#skills'], ['Education', '#education'], ['Credentials', '#credentials'], ['Contact', '#contact']];
  return <header className="header">
    <a className="brand" href="#top" aria-label="Niraimadi home">NS<span>.</span></a>
    <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Toggle navigation" aria-expanded={open} aria-controls="primary-navigation">{open ? <X/> : <Menu/>}</button>
    <div className={open ? 'header-right header-right-open' : 'header-right'}>
      <nav id="primary-navigation" className={open ? 'nav nav-open' : 'nav'} aria-label="Main navigation">
        {links.map(([name, href]) => <a key={name} href={href} onClick={() => setOpen(false)}>{name}</a>)}
      </nav>
      <a className="button button-resume" href={RESUME_URL} target="_blank" rel="noreferrer" onClick={() => setOpen(false)}>Resume <ArrowDownToLine size={16}/></a>
    </div>
  </header>;
}

function ProjectCard({ project }) {
  return <article className="project-card">
    <div className="project-top"><span className="project-number">{project.number}</span><span className="project-category">{project.category}</span></div>
    <div className="project-company">{project.company}</div><h3>{project.title}</h3><p className="project-summary">{project.summary}</p>
    <div className="project-detail"><span>THE CHALLENGE</span><p>{project.problem}</p></div>
    <div className="project-detail"><span>MY APPROACH</span><p>{project.approach}</p></div>
    <div className="project-impact"><span>OUTCOME</span><p>{project.impact}</p></div>
    <div className="tags">{project.stack.map(s => <span key={s}>{s}</span>)}</div>
  </article>;
}

function App() {
  return <><Header/><main id="top">
    <section className="hero section-wrap">
      <div className="hero-copy"><div className="eyebrow"><span className="status-dot"/> AI ENGINEERING · GENAI · ENTERPRISE SYSTEMS</div>
        <h1>Building intelligent systems<br/>for <em>real-world impact.</em></h1>
        <p className="hero-intro">I’m Niraimadi, an AI Engineer with 4.5+ years of experience across Generative AI, Agentic AI, data engineering and application development — building intelligent solutions grounded in strong software engineering.</p>
        <div className="hero-actions"><a className="button button-primary" href="#work">Explore my work <ArrowUpRight size={17}/></a><a className="button button-quiet" href="#contact">Get in touch <ArrowUpRight size={16}/></a></div>
        <div className="hero-meta"><span>CHENNAI, INDIA</span><span className="meta-line"/><span>PYTHON · GENAI · AGENTIC AI · AZURE</span></div>
      </div>
      <div className="hero-art" aria-label="Glowing AI brain connected to intelligent systems"><img src={`${import.meta.env.BASE_URL}images/hero-ai-illustration.png`} alt="Glowing AI brain with connected LLM, RAG, agents, data and Azure nodes"/><span className="art-caption">INTELLIGENCE, ENGINEERED.</span></div>
      <div className="hero-index">4.5+ <span>/</span> YEARS EXPERIENCE</div>
    </section>

    <section className="about section-wrap section-pad" id="about"><div className="section-label">01 / ABOUT</div><div className="about-layout"><div className="about-grid"><h2>Engineering intelligent<br/><em>solutions for the enterprise.</em></h2><div className="about-copy"><p>With 4.5+ years of software engineering experience, I work across AI, data and application development.</p><p>My experience includes building Generative AI applications, orchestrating intelligent workflows, developing backend services and APIs, and engineering data pipelines. I enjoy bringing these capabilities together to build practical AI-driven solutions for enterprise environments.</p><p>My current focus includes reliable AI-powered workflows using Python, LangChain, LangGraph and Azure AI services.</p></div></div><div className="profile-photo-slot"><img src={PROFILE_PHOTO_URL} alt="Niraimadi S" /></div></div></section>

    <section className="core-areas section-wrap section-pad" id="core-areas"><div className="section-label">02 / CORE AREAS OF HANDS-ON WORK</div><div className="skills-heading"><h2>What I build<br/><em>and work on.</em></h2><p>Practical capabilities shaped by hands-on experience across AI, software and data engineering.</p></div><div className="core-area-grid">{coreAreas.map(({icon: Icon, title, description}) => <div className="core-area-card" key={title}><div className="skill-icon"><Icon size={21}/></div><h3>{title}</h3><p>{description}</p></div>)}</div></section>

    <section className="work section-wrap section-pad" id="work"><div className="section-heading"><div><div className="section-label">03 / SELECTED WORK</div><h2>Projects with a <em>purpose.</em></h2></div><p>A selection of AI and software engineering work, focused on the problem, implementation choices and outcome.</p></div><div className="project-list">{projects.map(p => <ProjectCard key={p.number} project={p}/>)}</div></section>

    <section className="skills section-wrap section-pad" id="skills"><div className="section-label">04 / TECHNICAL SKILLS</div><div className="skills-heading"><h2>The tools behind<br/><em>the thinking.</em></h2><p>A practical engineering toolkit across AI, data, cloud and application development.</p></div><div className="skill-grid">{skills.map(({icon: Icon, title, items}) => <div className="skill-card" key={title}><div className="skill-icon"><Icon size={21}/></div><h3>{title}</h3><p>{items}</p></div>)}</div></section>

    <section className="experience section-wrap section-pad" id="experience"><div className="section-label">05 / EXPERIENCE</div><div className="section-heading experience-heading"><div><h2>Where I have<br/><em>made an impact.</em></h2></div><p>Roles spanning AI engineering, enterprise software and applied research.</p></div><div className="timeline">
      <div className="timeline-item"><div className="timeline-date"><span>JUN 2025 — PRESENT</span><div className="company-mark"><img src={companyLogos.capgemini} alt="Capgemini Invent logo"/></div></div><div><p className="role">Senior Data &amp; AI Engineer</p><p>Building Python- and Azure-based data workflows and LLM-powered document intelligence for enterprise compliance processes. Working across multi-agent extraction, structured data processing, regulatory validation, LLM evaluation, observability and production improvements.</p></div></div>
      <div className="timeline-item"><div className="timeline-date"><span>JUL 2022 — MAY 2025</span><div className="company-mark"><img src={companyLogos.ltimindtree} alt="LTIMindtree logo"/></div></div><div><p className="role">Full Stack AI Engineer</p><p>Developed enterprise applications and Generative AI solutions, including RAG-based document assistants, knowledge extraction and Agentic RAG policy automation. Worked across Python, LangChain, LangGraph, vector databases, Java, Spring Boot and Angular.</p></div></div>
      <div className="timeline-item"><div className="timeline-date"><span>JAN 2022 — MAY 2022</span><div className="company-mark company-mark-cmt"><img src={companyLogos.cmt} alt="Cambridge Mobile Telematics logo"/></div></div><div><p className="role">Software Developer Intern</p><p>Worked on Python-based testing for a scoring framework, improving testing efficiency by 30%. Created 20+ PostgreSQL reporting scripts and contributed to automated QA workflows.</p></div></div>
    </div><div className="recognition"><h2 className="recognition-heading">Rewards &amp; <em>recognition.</em></h2><div className="recognition-title"><Award size={20}/> AWARDS &amp; LEARNING HIGHLIGHTS</div><div className="recognition-list">
      <div className="recognition-entry"><h3>Fosfor GenAI Hackathon Winner — 2024</h3><p>Led a team to develop a GenAI-powered Data Science Assistant, competing against 50+ participants.</p></div>
      <div className="recognition-entry"><h3>Pioneer Squad Innovation Award — LTIMindtree, Q2 FY25</h3><p>Recognised for contributions to innovation as part of the Pioneer Squad.</p></div>
      <div className="recognition-entry"><h3>AI Inquisitor Badge — Capgemini, Q3 FY26</h3><p>Recognition of curiosity, continuous learning and engagement with emerging AI technologies.</p></div>
      <div className="recognition-entry"><h3>Activate Learn-a-thon 2026 — Capgemini</h3><p>Completed a structured learning initiative featuring learning courses, knowledge challenges and quiz-based assessments.</p></div>
    </div></div></section>

    <section className="education section-wrap section-pad" id="education"><div className="section-label">06 / EDUCATION</div><div className="education-card"><div className="education-brand"><div className="college-seal"><img src={COLLEGE_LOGO_URL} alt="Sri Venkateswara College of Engineering official emblem"/></div><div><div className="credential-kicker">UNDERGRADUATE</div><h3>Sri Venkateswara College of Engineering</h3></div></div><p className="degree">Bachelor of Engineering — Electronics and Communication Engineering</p><div className="education-meta"><span>2018 — 2022</span><strong>CGPA 9.5</strong></div></div></section>

    <section className="certifications section-wrap section-pad" id="credentials"><div className="section-label">07 / CERTIFICATIONS</div><div className="certifications-card"><div className="credential-kicker">PROFESSIONAL CREDENTIALS</div><ul className="certification-list">
      <li><a href="https://www.credly.com/badges/f0948b44-071d-434d-9692-31d2ebccfb9d/linked_in_profile?trk=public_profile_see-credential" target="_blank" rel="noreferrer">Claude Certified Architect — Professional <ExternalLink size={13}/></a><small>Anthropic</small></li>
      <li><a href="https://learn.microsoft.com/api/credentials/share/en-us/SNIRAIMADI-0079/21E8AED12F81BD1D?sharingId" target="_blank" rel="noreferrer">Microsoft Certified: Azure AI Apps and Agents Developer Associate <ExternalLink size={13}/></a><small>Microsoft · AI-103</small></li>
      <li><a href="https://www.coursera.org/account/accomplishments/specialization/7KEOUNIN5G0Q" target="_blank" rel="noreferrer">IBM Generative AI Engineering Specialization <ExternalLink size={13}/></a><small>IBM · Coursera</small></li>
      <li><a href="https://www.credly.com/badges/854221f9-d37f-46ea-af1c-3c5f8adf26f6" target="_blank" rel="noreferrer">Claude Certified Architect — Foundations <ExternalLink size={13}/></a><small>Anthropic</small></li>
      <li><a href="https://www.credly.com/badges/6db1a270-b410-4d97-8803-14d9e7c93c58/linked_in_profile?trk=public_profile_see-credential" target="_blank" rel="noreferrer">Claude Certified Developer — Foundations <ExternalLink size={13}/></a><small>Anthropic</small></li>
      <li><a href="https://www.credly.com/badges/1b3e08f6-5927-42e7-a7eb-2b4903a4e512/linked_in_profile?trk=public_profile_certification-title" target="_blank" rel="noreferrer">Claude Certified Associate — Foundations <ExternalLink size={13}/></a><small>Anthropic</small></li>
      <li><a href="https://learn.microsoft.com/api/credentials/share/en-us/SNIRAIMADI-0079/3FD415F0DCB8176C?sharingId" target="_blank" rel="noreferrer">Microsoft Certified: Azure Fundamentals <ExternalLink size={13}/></a><small>Microsoft · AZ-900</small></li>
    </ul><div className="credly-panel"><a href={CREDLY_PROFILE_URL} target="_blank" rel="noreferrer">View verified certifications and badges on Credly <ExternalLink size={14}/></a></div></div></section>

    <section className="contact section-wrap" id="contact"><div className="section-label">08 / CONTACT</div><p className="contact-kicker">OPEN TO AI ENGINEERING CHALLENGES & COLLABORATIONS</p><h2>Let’s turn ideas<br/>into <em>intelligent solutions.</em></h2><a className="contact-email" href="mailto:niraimadikpm@gmail.com">Email me <ArrowUpRight size={20}/></a><div className="contact-links"><a href="https://www.linkedin.com/in/niraimadi-s" target="_blank" rel="noreferrer"><Linkedin size={17}/> LinkedIn <ExternalLink size={13}/></a><a href="https://github.com/Niraimadi" target="_blank" rel="noreferrer"><Github size={17}/> GitHub <ExternalLink size={13}/></a></div></section>
  </main><footer className="footer section-wrap"><span>© {new Date().getFullYear()} NIRAIMADI S</span><span>AI ENGINEERING · GENAI · AGENTIC AI</span><a href="#top">BACK TO TOP <ChevronRight size={13}/></a></footer></>;
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App/></React.StrictMode>);
