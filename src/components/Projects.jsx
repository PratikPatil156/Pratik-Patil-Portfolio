import React, { useState } from 'react';
import { Plus, ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';

const FEATURED_PROJECTS = [
  {
    num: '01.',
    badge: 'Featured Platform',
    title: 'SMARTHIRE ENTERPRISE',
    category: 'AI RECRUITMENT & ATS MATCHING PLATFORM',
    tagline: 'AI-driven resume screening with real-time ATS match scoring.',
    description: 'Parses candidate resumes in real-time against job requirements with automated ATS scoring algorithms, interactive pipeline dashboards, Google Meet dynamic scheduling, and JWT/Bcrypt security.',
    image: 'images/projects/project-1.webp?v=5',
    mediaLabel: 'SMARTHIRE // ATS PLATFORM',
    liveUrl: 'https://smarthire-web-xba5.onrender.com/',
    github: 'https://github.com/PratikPatil156',
    details: 'Architected with FastAPI, React.js, and MySQL. Features Bcrypt password encryption, PDF/DOCX multi-format parsers, and Docker containerization.',
    stack: ['React.js', 'FastAPI', 'Python', 'MySQL', 'JWT Auth', 'Docker']
  },
  {
    num: '02.',
    badge: 'Generative AI & RAG',
    title: 'NOVAQUEST AI',
    category: 'MULTILINGUAL RAG DOCUMENT QA SYSTEM',
    tagline: 'Multilingual RAG architecture powered by LangChain & Groq.',
    description: 'Privacy-first self-hosted RAG platform answering English, Hindi, and Hinglish queries with LangChain, Groq API (LLaMA-3), ChromaDB vector store, and 100% Pytest chunk ID stability.',
    image: 'images/projects/novaquest-1.webp?v=1',
    images: [
      { src: 'images/projects/novaquest-1.webp?v=1', label: 'Landing & Retrieval Terminal' },
      { src: 'images/projects/novaquest-2.webp?v=1', label: 'Private Workspace Sign Up' },
      { src: 'images/projects/novaquest-3.webp?v=1', label: 'Architecture & Security' },
      { src: 'images/projects/novaquest-4.webp?v=1', label: 'Document Q&A Workspace' }
    ],
    mediaLabel: 'NOVAQUEST // VECTOR ENGINE',
    liveUrl: 'https://novaquest-web.onrender.com/',
    github: 'https://github.com/PratikPatil156',
    details: 'Sub-second semantic vector retrieval with ChromaDB, multi-turn conversational memory, cross-lingual embeddings, and REST endpoints.',
    stack: ['LangChain', 'ChromaDB', 'Groq API', 'Python', 'FastAPI', 'Docker']
  },
  {
    num: '03.',
    badge: 'Stateful Agents & Tool Calling',
    title: 'SMARTCHAT AI',
    category: 'STATEFUL AI AGENT WITH TOOL CALLING',
    tagline: 'Stateful AI agent with tool calling and SQLite session persistence.',
    description: 'Developed a stateful AI agent with LangGraph and Groq LPU, implementing tool/function calling (Search, Math) and context management through SQLite-backed session persistence. Added LangSmith observability to trace tool calls and agent state across conversations.',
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
    details: 'Stateful LangGraph architecture with checkpointed SQLite memory, real-time function calling, conversational context retrieval, and LangSmith telemetry.',
    stack: ['Python', 'LangGraph', 'LangChain', 'LangSmith', 'Groq API', 'SQLite', 'Streamlit']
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
  const [activeIdx, setActiveIdx] = useState(0);
  const hasGallery = slides.length > 1;
  const current = slides[activeIdx];

  const handlePrev = () => {
    setActiveIdx((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleNext = () => {
    setActiveIdx((prev) => (prev + 1) % slides.length);
  };

  return (
    <div className="at-media-stage">
      <div className="at-project-media">
        <img
          src={current.src}
          alt={hasGallery ? `${project.title} - ${current.label}` : project.title}
          className="at-project-image"
          loading="lazy"
        />
        <span className="at-media-label">{project.mediaLabel}</span>

        {hasGallery && (
          <>
            <button
              type="button"
              onClick={handlePrev}
              aria-label={`Previous ${project.title} screenshot`}
              className="absolute left-2.5 top-1/2 -translate-y-1/2 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-black/70 hover:bg-[#ccff00] text-white hover:text-black border border-white/20 hover:border-[#ccff00] backdrop-blur-md flex items-center justify-center transition-all duration-200 shadow-lg cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label={`Next ${project.title} screenshot`}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-black/70 hover:bg-[#ccff00] text-white hover:text-black border border-white/20 hover:border-[#ccff00] backdrop-blur-md flex items-center justify-center transition-all duration-200 shadow-lg cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </>
        )}
      </div>

      {hasGallery && (
        <div className="mt-3 space-y-2">
          <div className="flex items-center justify-between text-[11px] font-mono text-neutral-400 px-0.5">
            <span className="text-neutral-300 truncate">{current.label}</span>
            <span className="text-[#ccff00] font-semibold flex-shrink-0">
              {String(activeIdx + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
            </span>
          </div>

          <div
            className="grid gap-1.5 sm:gap-2"
            style={{ gridTemplateColumns: `repeat(${Math.min(slides.length, 6)}, minmax(0, 1fr))` }}
          >
            {slides.map((slide, idx) => {
              const isSelected = idx === activeIdx;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  aria-label={`View ${slide.label}`}
                  className={`relative rounded-md overflow-hidden border transition-all duration-200 aspect-[16/9] bg-[#090a10] cursor-pointer ${
                    isSelected
                      ? 'border-[#ccff00] ring-1 ring-[#ccff00]/50 opacity-100 scale-[1.02]'
                      : 'border-white/10 opacity-55 hover:opacity-90 hover:border-white/30'
                  }`}
                >
                  <img
                    src={slide.src}
                    alt={`${project.title} thumbnail ${idx + 1}`}
                    className="w-full h-full object-cover object-top"
                    loading="lazy"
                  />
                </button>
              );
            })}
          </div>
        </div>
      )}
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
