import React, { useState, useEffect } from 'react';
import { Plus, ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';

const FEATURED_PROJECTS = [
  {
    num: '01.',
    badge: 'Stateful Agents & Tool Calling',
    title: 'SMARTCHAT AI',
    category: 'STATEFUL AI AGENT WITH TOOL CALLING',
    tagline: 'Stateful AI agent with tool calling and SQLite session persistence.',
    description: 'Developed a full-stack stateful AI agent using FastAPI, React.js, LangGraph, and Groq API, with MCP plugin support, built-in tools (Web Search, Stock Price, Calculator, Document Search via scikit-learn), and PostgreSQL (Neon) + SQLite session persistence.',
    image: 'images/projects/smartchat-1.webp?v=1',
    images: [
      { src: 'images/projects/smartchat-1.webp?v=1', label: 'Landing Page' },
      { src: 'images/projects/smartchat-2.webp?v=1', label: 'Capabilities & Stack' },
      { src: 'images/projects/smartchat-3.webp?v=1', label: 'Chat Workspace' },
      { src: 'images/projects/smartchat-4.webp?v=1', label: 'Tools & MCP Servers' },
      { src: 'images/projects/smartchat-5.webp?v=1', label: 'Code Generation' },
      { src: 'images/projects/smartchat-6.webp?v=1', label: 'Structured Responses' }
    ],
    mediaLabel: 'SMARTCHAT // STATEFUL AGENT',
    liveUrl: 'https://smartchat-ai-jxzn.onrender.com/',
    github: 'https://github.com/PratikPatil156',
    details: 'Full-stack LangGraph agent with FastAPI, React.js + Tailwind CSS, MCP integrations, PostgreSQL (Neon) & SQLite persistence, Docker containerization, and Render deployment.',
    stack: ['Python', 'FastAPI', 'LangGraph', 'Groq API', 'React.js', 'Tailwind CSS', 'PostgreSQL (Neon)', 'SQLite', 'scikit-learn', 'MCP', 'Docker', 'Render']
  },
  {
    num: '02.',
    badge: 'Generative AI & RAG',
    title: 'NOVAQUEST AI',
    category: 'MULTILINGUAL RAG DOCUMENT QA SYSTEM',
    tagline: 'Multilingual RAG architecture powered by LangChain, Groq LLM & pgvector.',
    description: 'Privacy-first RAG platform answering English, Hindi, and Hinglish queries over PDF, TXT, and Markdown files using hybrid pgvector + BM25 RRF retrieval, Gemini Embeddings, Groq LLM streaming, and Brevo email OTP authentication.',
    image: 'images/projects/novaquest-1.webp?v=1',
    images: [
      { src: 'images/projects/novaquest-1.webp?v=1', label: 'Landing & Retrieval Terminal' },
      { src: 'images/projects/novaquest-2.webp?v=1', label: 'Private Workspace Sign Up' },
      { src: 'images/projects/novaquest-3.webp?v=1', label: 'Architecture & Security' },
      { src: 'images/projects/novaquest-4.webp?v=1', label: 'Document Q&A Workspace' },
      { src: 'images/projects/novaquest-5.webp?v=1', label: 'Multilingual Hindi Q&A' }
    ],
    mediaLabel: 'NOVAQUEST // VECTOR ENGINE',
    liveUrl: 'https://novaquest-web.onrender.com/',
    github: 'https://github.com/PratikPatil156',
    details: 'Built with Python, FastAPI, React.js + Vite, PostgreSQL (pgvector), LangChain, Groq LLM, Gemini Embeddings, LangSmith tracing, Brevo OTP security, and deployed on Render.',
    stack: ['Python', 'FastAPI', 'React.js', 'Vite', 'PostgreSQL (pgvector)', 'LangChain', 'Groq LLM', 'Gemini Embeddings', 'LangSmith', 'Brevo', 'Render']
  },
  {
    num: '03.',
    badge: 'Featured Platform',
    title: 'SMARTHIRE ENTERPRISE',
    category: 'AI RECRUITMENT & ATS MATCHING PLATFORM',
    tagline: 'AI-driven resume screening with real-time ATS match scoring.',
    description: 'Parses candidate resumes in real-time against job requirements with automated ATS scoring algorithms, interactive pipeline dashboards, Google Meet dynamic scheduling, and JWT/Bcrypt security.',
    image: 'images/projects/smarthire-1.webp?v=1',
    images: [
      { src: 'images/projects/smarthire-1.webp?v=1', label: 'Landing Page' },
      { src: 'images/projects/smarthire-2.webp?v=1', label: 'HR Portal Overview' },
      { src: 'images/projects/smarthire-3.webp?v=1', label: 'Account Registration' },
      { src: 'images/projects/smarthire-4.webp?v=1', label: 'HR Analytics Dashboard' },
      { src: 'images/projects/smarthire-5.webp?v=2', label: 'AI Hiring Assistant' },
      { src: 'images/projects/smarthire-6.webp?v=1', label: 'Job Openings' },
      { src: 'images/projects/smarthire-7.webp?v=1', label: 'Candidates & AI Scores' },
      { src: 'images/projects/smarthire-8.webp?v=1', label: 'AI Resume Analysis' },
      { src: 'images/projects/smarthire-9.webp?v=1', label: 'Interview Command Board' },
      { src: 'images/projects/smarthire-10.webp?v=1', label: 'Recommendation Matrix' },
      { src: 'images/projects/smarthire-11.webp?v=1', label: 'HR Recruiter Profile' },
      { src: 'images/projects/smarthire-12.webp?v=1', label: 'Admin System Health' },
      { src: 'images/projects/smarthire-13.webp?v=1', label: 'Skills & Tags Directory' },
      { src: 'images/projects/smarthire-14.webp?v=1', label: 'Activity Audit Log' },
      { src: 'images/projects/smarthire-15.webp?v=1', label: 'Candidate Dashboard' },
      { src: 'images/projects/smarthire-16.webp?v=1', label: 'Candidate Resume Insights' },
      { src: 'images/projects/smarthire-17.webp?v=1', label: 'Recommended Jobs' },
      { src: 'images/projects/smarthire-18.webp?v=1', label: 'Saved Opportunities' },
      { src: 'images/projects/smarthire-19.webp?v=1', label: 'My Applications & Call' },
      { src: 'images/projects/smarthire-20.webp?v=1', label: 'Candidate Profile' }
    ],
    mediaLabel: 'SMARTHIRE // ATS PLATFORM',
    liveUrl: 'https://smarthire-web-xba5.onrender.com/',
    github: 'https://github.com/PratikPatil156',
    details: 'Architected with React.js, Tailwind CSS, FastAPI, Python, and MySQL (TiDB Cloud). Features REST APIs, JWT auth, bcrypt encryption, PDF/DOCX parsers, and Docker containerization.',
    stack: ['React.js', 'Tailwind CSS', 'FastAPI', 'Python', 'MySQL (TiDB Cloud)', 'REST APIs', 'JWT', 'bcrypt', 'Docker']
  },
  {
    num: '04.',
    badge: 'Multimodal AI & Video RAG',
    title: 'YOUTUBE AI AGENT',
    category: 'INTERACTIVE VIDEO ANALYZER & TIMESTAMPED RAG ENGINE',
    tagline: 'Interactive YouTube video analyzer & timestamped RAG chat engine.',
    description: 'Developed an interactive YouTube video analyzer generating structured lesson overviews and 5-question comprehension quizzes using Groq LLMs. Built a vector-grounded RAG chat engine with Hugging Face embeddings and FAISS, enabling users to ask questions with exact timestamp citations.',
    image: 'images/projects/project-3.webp?v=5',
    mediaLabel: 'YOUTUBE AI // MULTIMODAL RAG',
    github: 'https://github.com/PratikPatil156',
    details: 'Designed a full-stack architecture with FastAPI backend and React frontend, implementing rate-limit safeguards, bilingual support (English & Hindi), and FAISS similarity search.',
    stack: ['LangChain', 'Groq API', 'Hugging Face', 'FAISS', 'FastAPI', 'React.js']
  },
  {
    num: '05.',
    badge: 'Multi-Agent & LangGraph',
    title: 'AI BLOG GENERATION AGENT',
    category: 'ORCHESTRATOR-WORKER MULTI-AGENT SYSTEM',
    tagline: 'Multi-agent blog generation with LangGraph Orchestrator-Worker graph.',
    description: 'Built a multi-agent blog generation system using LangGraph’s Orchestrator-Worker architecture with Planner, Router, Worker, and Reducer nodes for parallel task execution. Integrated Tavily Search API for research and used LangSmith to trace and debug agent runs and output quality.',
    image: 'images/projects/project-4.webp?v=5',
    mediaLabel: 'LANGGRAPH // MULTI-AGENT GRAPH',
    github: 'https://github.com/PratikPatil156',
    details: 'Features cyclical LangGraph multi-agent execution, state reducer aggregation, dynamic web research via Tavily, and production observability with LangSmith.',
    stack: ['Python', 'LangGraph', 'LangChain', 'Groq API', 'LangSmith', 'Tavily API', 'Streamlit']
  },
  {
    num: '06.',
    badge: 'Computer Vision & Deep Learning',
    title: 'GREENCLASSIFY',
    category: 'CNN-BASED VEGETABLE IMAGE CLASSIFICATION',
    tagline: 'Vegetable image classification powered by TensorFlow CNN.',
    description: 'Developed a CNN-based deep learning model for automated vegetable image classification using TensorFlow and Python. Implemented image preprocessing, feature extraction, data augmentation, and dataset optimization pipelines to achieve 99.8% classification accuracy across 50+ vegetable varieties.',
    image: 'images/projects/project-6.webp?v=6',
    mediaLabel: 'GREENCLASSIFY // CNN VISION',
    github: 'https://github.com/PratikPatil156',
    details: 'Applied computer vision and convolutional neural network concepts for real-time classification, hyperparameter tuning, and lightweight Flask REST API inference.',
    stack: ['Python', 'Flask', 'TensorFlow', 'CNN', 'Computer Vision', 'NumPy', 'Pillow', 'React.js']
  },
  {
    num: '07.',
    badge: 'Machine Learning & NLP',
    title: 'RESTAURANT RECOMMENDATION SYSTEM',
    category: 'CONTENT-BASED ML RECOMMENDER ENGINE',
    tagline: 'Personalized restaurant discovery with TF-IDF and Cosine Similarity.',
    description: 'Developed a content-based restaurant recommendation system using TF-IDF Vectorization and Cosine Similarity to suggest similar dining spots based on user preferences. Performed data cleaning and feature engineering on a large-scale Zomato dataset, serving real-time predictions through an interactive Flask web application.',
    image: 'images/projects/project-7.webp?v=6',
    mediaLabel: 'RECOMMENDER // TF-IDF NLP',
    github: 'https://github.com/PratikPatil156',
    details: 'Generated personalized recommendations by vectorizing cuisines, ratings, cost, and customer reviews using Scikit-learn and Pandas with sub-second similarity matching.',
    stack: ['Python', 'Flask', 'Scikit-learn', 'Pandas', 'TF-IDF', 'Cosine Similarity', 'HTML/CSS']
  }
];

function ProjectMedia({ project }) {
  const slides =
    project.images && project.images.length > 0
      ? project.images
      : [{ src: project.image, label: project.title }];
  const hasGallery = slides.length > 1;
  const extendedSlides = hasGallery
    ? [slides[slides.length - 1], ...slides, slides[0]]
    : slides;

  const [trackIdx, setTrackIdx] = useState(hasGallery ? 1 : 0);
  const [isTransitioning, setIsTransitioning] = useState(true);
  const [isPaused, setIsPaused] = useState(false);

  const activeDotIdx = hasGallery
    ? (trackIdx - 1 + slides.length) % slides.length
    : 0;

  // Re-enable transition on the frame after an instant clone-to-real snap
  useEffect(() => {
    if (isTransitioning) return;
    let raf1 = 0;
    let raf2 = 0;
    raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(() => {
        setIsTransitioning(true);
      });
    });
    return () => {
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
    };
  }, [isTransitioning]);

  // Fallback snap if transitionend doesn't fire (e.g. background tab)
  useEffect(() => {
    if (!hasGallery) return;
    if (trackIdx !== 0 && trackIdx !== slides.length + 1) return;
    const fallback = setTimeout(() => {
      setIsTransitioning(false);
      setTrackIdx(trackIdx === 0 ? slides.length : 1);
    }, 750);
    return () => clearTimeout(fallback);
  }, [hasGallery, trackIdx, slides.length]);

  useEffect(() => {
    if (!hasGallery || isPaused) return;
    const timer = setInterval(() => {
      setIsTransitioning(true);
      setTrackIdx((prev) => (prev >= slides.length + 1 ? slides.length + 1 : prev + 1));
    }, 3200);
    return () => clearInterval(timer);
  }, [hasGallery, isPaused, slides.length]);

  const handleTransitionEnd = (e) => {
    if (e.target !== e.currentTarget || !hasGallery) return;
    if (trackIdx === slides.length + 1) {
      setIsTransitioning(false);
      setTrackIdx(1);
    } else if (trackIdx === 0) {
      setIsTransitioning(false);
      setTrackIdx(slides.length);
    }
  };

  const handlePrev = () => {
    if (trackIdx <= 0) return;
    setIsTransitioning(true);
    setTrackIdx((prev) => prev - 1);
  };

  const handleNext = () => {
    if (trackIdx >= slides.length + 1) return;
    setIsTransitioning(true);
    setTrackIdx((prev) => prev + 1);
  };

  return (
    <div className="at-media-stage">
      <div
        className="at-project-media group/media"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <div
          onTransitionEnd={handleTransitionEnd}
          className={`flex items-center will-change-transform ${
            isTransitioning
              ? 'transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]'
              : ''
          }`}
          style={{ transform: `translateX(-${trackIdx * 100}%)` }}
        >
          {extendedSlides.map((slide, idx) => (
            <div
              key={idx}
              className={`w-full flex-shrink-0 ${
                hasGallery ? 'aspect-[2/1] flex items-center justify-center bg-[#090a10]' : ''
              }`}
            >
              <img
                src={slide.src}
                alt={hasGallery ? `${project.title} - ${slide.label}` : project.title}
                className={hasGallery ? 'w-full h-full object-contain' : 'at-project-image'}
                loading={hasGallery ? 'eager' : 'lazy'}
              />
            </div>
          ))}
        </div>
        <span className="at-media-label">{project.mediaLabel}</span>

        {hasGallery && (
          <>
            <button
              type="button"
              onClick={handlePrev}
              aria-label={`Previous ${project.title} screenshot`}
              className="absolute left-2.5 top-1/2 -translate-y-1/2 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-black/65 hover:bg-[#ccff00] text-white hover:text-black border border-white/20 hover:border-[#ccff00] backdrop-blur-md flex items-center justify-center transition-all duration-200 shadow-lg cursor-pointer opacity-80 sm:opacity-0 sm:group-hover/media:opacity-100"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label={`Next ${project.title} screenshot`}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-black/65 hover:bg-[#ccff00] text-white hover:text-black border border-white/20 hover:border-[#ccff00] backdrop-blur-md flex items-center justify-center transition-all duration-200 shadow-lg cursor-pointer opacity-80 sm:opacity-0 sm:group-hover/media:opacity-100"
            >
              <ChevronRight className="w-4 h-4" />
            </button>

            <div
              className={`absolute bottom-2.5 left-1/2 -translate-x-1/2 flex items-center px-2.5 py-1 rounded-full bg-black/65 border border-white/10 backdrop-blur-md max-w-[92%] ${
                slides.length > 8 ? 'gap-1' : 'gap-1.5'
              }`}
            >
              {slides.map((slide, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    setIsTransitioning(true);
                    setTrackIdx(idx + 1);
                  }}
                  aria-label={`Slide ${idx + 1}: ${slide.label}`}
                  className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer flex-shrink-0 ${
                    idx === activeDotIdx
                      ? slides.length > 8
                        ? 'w-4 bg-[#ccff00]'
                        : 'w-5 bg-[#ccff00]'
                      : slides.length > 8
                      ? 'w-1 bg-white/40 hover:bg-white/75'
                      : 'w-1.5 bg-white/40 hover:bg-white/75'
                  }`}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="at-projects-section max-w-7xl mx-auto px-6 sm:px-14 border-t border-white/5 scroll-mt-24 select-none">
      
      {/* Section Header */}
      <header className="at-project-header">
        <div>
          <p className="text-[11px] font-mono tracking-[0.25em] text-neutral-400 uppercase">
            A selection of what I build
          </p>
          <h2 className="at-project-title-large font-display text-white">
            SELECTED <span className="what-i-can-do-gradient">WORK.</span>
          </h2>
        </div>
        <p className="text-xs sm:text-sm text-neutral-400 max-w-xs pb-1 leading-relaxed font-sans hidden md:block">
          From intelligent assistants to real-world platforms. Ideas, engineered into something useful.
        </p>
      </header>

      {/* Alternating Project List */}
      <div className="at-project-list">
        {FEATURED_PROJECTS.map((project, index) => {
          const isReversed = index % 2 !== 0;

          return (
            <article 
              key={index} 
              className={`at-project-row group ${isReversed ? 'reversed' : ''}`}
            >
              {/* Media Stage */}
              <ProjectMedia project={project} />

              {/* Project Copy */}
              <div className="at-project-copy">
                <div className="at-project-rule" aria-hidden="true">
                  <span />
                </div>
                
                <div className="at-project-index">
                  <span>{project.num}</span>
                  <span>{project.badge}</span>
                </div>

                <h3 className="at-project-heading font-display">
                  {project.title}
                </h3>

                <p className="at-project-category">
                  {project.category}
                </p>

                <p className="at-project-tagline font-sans">
                  {project.tagline}
                </p>

                <p className="at-project-description font-sans">
                  {project.description}
                </p>

                {/* Actions */}
                <div className="at-project-actions">
                  {project.liveUrl && (
                    <a 
                      href={project.liveUrl} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="at-lime-btn"
                    >
                      <span>Live Demo</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                  <a 
                    href={project.github} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className={project.liveUrl ? 'at-outline-btn' : 'at-lime-btn'}
                  >
                    <span>GitHub</span>
                    <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="6" y1="3" x2="6" y2="15"></line>
                      <circle cx="18" cy="6" r="3"></circle>
                      <circle cx="6" cy="18" r="3"></circle>
                      <path d="M18 9a9 9 0 0 1-9 9"></path>
                    </svg>
                  </a>
                </div>

                {/* Details Accordion */}
                <details className="at-project-details">
                  <summary>
                    <span>Stack &amp; project details</span>
                    <Plus className="w-3.5 h-3.5 transition-transform" />
                  </summary>
                  <div className="at-project-details-content">
                    <p>{project.details}</p>
                    <ul>
                      {project.stack.map((item, sIdx) => (
                        <li key={sIdx}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </details>

              </div>
            </article>
          );
        })}
      </div>

    </section>
  );
}
