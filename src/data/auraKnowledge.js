import { personalInfo, experience, education, certifications } from './portfolioData';

export const QUICK_QUESTIONS = [
  'Live Projects?',
  'SmartChat AI',
  'NovaQuest AI',
  'SmartHire',
  'Tech Stack?',
  'Experience?',
  'Education?',
  'Certifications?',
  'Contact',
];

const HINGLISH_REGEX =
  /[\u0900-\u097F]|\b(kya|kaise|kaisa|kaun|kahan|batao|bata|dikhao|dikha|hai|hain|karo|namaste|banaya|banaye|kaam|padhai|bhai|yaar|samjhao|konsa|kaunsa|kitna|kitne|aap|unke|uska|inki|chahiye|milega|karna|baare|mein|par|haan|nahi|achha)\b/i;

function detectHinglish(text) {
  return HINGLISH_REGEX.test(text);
}

function countMatches(lower, patterns) {
  let score = 0;
  for (const p of patterns) {
    if (typeof p === 'string') {
      if (lower.includes(p)) score += p.includes(' ') ? 3 : 2;
    } else if (p.test(lower)) {
      score += 2;
    }
  }
  return score;
}

const INTENTS = [
  {
    id: 'greeting',
    patterns: [
      /^(hi|hii+|hello|hey|yo|hola|namaste|hlo|vera)\b/i,
      'good morning',
      'good afternoon',
      'good evening',
      'how are you',
      'who are you',
      'kaise ho',
      'kaun ho',
      'vera',
    ],
    en: "Hey there! I'm VERA, Pratik Patil's portfolio assistant. You can ask me about his 3 live-deployed AI products (SmartChat AI, NovaQuest AI, SmartHire), his Star Softech experience, tech stack, B.Tech CSE education, certifications, or hiring details!",
    hi: "Namaste! Main VERA hoon, Pratik Patil ki AI portfolio assistant. Aap mujhse unke 3 live AI products (SmartChat AI, NovaQuest AI, SmartHire), Star Softech experience, tech stack, B.Tech CSE education, certifications ya contact details ke baare me pooch sakte hain!",
  },
  {
    id: 'smartchat',
    patterns: [
      'smartchat',
      'smart chat',
      'mcp',
      'vision',
      'voice',
      'tool calling',
      'neon',
      'scikit-learn',
      'stateful agent',
    ],
    en: "SmartChat AI (#1 Project) is a full-stack stateful LangGraph agent with vision, voice, built-in tools (Web Search, Stock Price, Calculator, Document Search via scikit-learn), and MCP plugins (Time & Timezone, Canva).\nStack: Python, FastAPI, LangGraph, Groq API, React.js, Tailwind CSS, PostgreSQL (Neon), SQLite, scikit-learn, MCP, Docker, Render.\nLive Demo: https://smartchat-ai-jxzn.onrender.com/",
    hi: "SmartChat AI (#1 Project) ek full-stack stateful LangGraph agent hai jisme vision, voice, built-in tools (Web Search, Stock Price, Calculator, Document Search) aur MCP plugins support hai.\nStack: Python, FastAPI, LangGraph, Groq API, React.js, Tailwind CSS, PostgreSQL (Neon), SQLite, scikit-learn, MCP, Docker, Render.\nLive Demo: https://smartchat-ai-jxzn.onrender.com/",
  },
  {
    id: 'novaquest',
    patterns: [
      'novaquest',
      'nova quest',
      'nova ai',
      /\bnova\b/i,
      'pgvector',
      'bm25',
      'brevo',
      'gemini embeddings',
      'hybrid rag',
      'multilingual rag',
      'hinglish',
    ],
    en: "NovaQuest AI (#2 Project) is a privacy-first multilingual hybrid RAG platform supporting English, Hindi, and Hinglish over PDF, TXT, and Markdown files with pgvector + BM25 RRF retrieval, SSE token streaming, and Brevo email OTP security.\nStack: Python, FastAPI, React.js, Vite, PostgreSQL (pgvector), LangChain, Groq LLM, Gemini Embeddings, LangSmith, Brevo, Render.\nLive Demo: https://novaquest-web.onrender.com/",
    hi: "NovaQuest AI (#2 Project) ek multilingual hybrid RAG platform hai jo English, Hindi aur Hinglish me PDF/TXT/Markdown files se grounded answers deta hai (pgvector + BM25, SSE streaming aur Brevo OTP security ke saath).\nStack: Python, FastAPI, React.js, Vite, PostgreSQL (pgvector), LangChain, Groq LLM, Gemini Embeddings, LangSmith, Brevo, Render.\nLive Demo: https://novaquest-web.onrender.com/",
  },
  {
    id: 'smarthire',
    patterns: [
      'smarthire',
      'smart hire',
      'ats',
      'tidb',
      'recruitment',
      'hiring platform',
      'hr portal',
      'interview command',
      'resume parsing',
    ],
    en: "SmartHire Enterprise (#3 Project) is an AI recruitment & ATS matching platform featuring real-time resume parsing, candidate match scoring, HR & Candidate portals, an AI hiring assistant, interview scheduling, and JWT/bcrypt security.\nStack: React.js, Tailwind CSS, FastAPI, Python, MySQL (TiDB Cloud), REST APIs, JWT, bcrypt, Docker.\nLive Demo: https://smarthire-web-xba5.onrender.com/",
    hi: "SmartHire Enterprise (#3 Project) ek AI recruitment & ATS matching platform hai jisme real-time resume parsing, ATS match scoring, HR & Candidate dashboards, AI hiring assistant aur interview scheduling hai.\nStack: React.js, Tailwind CSS, FastAPI, Python, MySQL (TiDB Cloud), REST APIs, JWT, bcrypt, Docker.\nLive Demo: https://smarthire-web-xba5.onrender.com/",
  },
  {
    id: 'youtube_ai',
    patterns: ['youtube', 'video analyzer', 'faiss', 'timestamp'],
    en: "YouTube AI Agent (#4 Project) analyzes YouTube videos to generate structured lesson overviews and 5-question quizzes using Groq LLMs, plus a bilingual (English & Hindi) FAISS + Hugging Face RAG chat engine with exact timestamp citations. Stack: LangChain, Groq API, Hugging Face, FAISS, FastAPI, React.js.",
    hi: "YouTube AI Agent (#4 Project) YouTube videos ka structured lesson overview aur 5-question quiz banata hai, aur FAISS + Hugging Face RAG chat se exact timestamp citations ke saath English/Hindi me answers deta hai.",
  },
  {
    id: 'blog_agent',
    patterns: ['blog', 'orchestrator', 'tavily'],
    en: "AI Blog Generation Agent (#5 Project) uses LangGraph's Orchestrator-Worker graph (Planner, Router, Worker, Reducer nodes) with Tavily Search API for web research and LangSmith tracing. Stack: Python, LangGraph, LangChain, Groq API, LangSmith, Tavily API, Streamlit.",
    hi: "AI Blog Generation Agent (#5 Project) LangGraph ke Orchestrator-Worker architecture (Planner, Router, Worker, Reducer) aur Tavily Search API se parallel research karke structured blogs generate karta hai.",
  },
  {
    id: 'greenclassify',
    patterns: ['greenclassify', 'vegetable', 'cnn', 'tensorflow', '99.8'],
    en: "GreenClassify (#6 Project) is a TensorFlow CNN computer vision model achieving 99.8% classification accuracy across 50+ vegetable varieties, served via a Flask + React.js inference app.",
    hi: "GreenClassify (#6 Project) ek TensorFlow CNN computer vision model hai jo 50+ vegetable varieties ko 99.8% accuracy ke saath classify karta hai (Flask + React.js web app).",
  },
  {
    id: 'restaurant',
    patterns: ['restaurant', 'zomato', 'cosine', 'tf-idf', 'recommender', 'recommendation'],
    en: "Restaurant Recommendation System (#7 Project) is a content-based ML recommender built on a Zomato dataset using Scikit-learn TF-IDF Vectorization, Cosine Similarity, Pandas, and Flask.",
    hi: "Restaurant Recommendation System (#7 Project) Zomato dataset par TF-IDF Vectorization aur Cosine Similarity use karke personalized restaurant suggestions deta hai (Python, Flask, Scikit-learn, Pandas).",
  },
  {
    id: 'live_projects',
    patterns: [
      'live project',
      'live demo',
      'deployed',
      'render',
      'project',
      'projects',
      'selected work',
      'portfolio',
      'built',
      'banaya',
      'banaye',
    ],
    en: "Pratik has 3 live-deployed flagship AI products plus 4 more AI/ML projects:\n1. SmartChat AI — https://smartchat-ai-jxzn.onrender.com/\n2. NovaQuest AI — https://novaquest-web.onrender.com/\n3. SmartHire Enterprise — https://smarthire-web-xba5.onrender.com/\n4. YouTube AI Agent • 5. AI Blog Generation Agent • 6. GreenClassify (99.8% CNN) • 7. Restaurant Recommendation System.\nAsk about any project name for its full stack!",
    hi: "Pratik ne 3 live-deployed AI products aur 4 aur AI/ML projects banaye hain:\n1. SmartChat AI — https://smartchat-ai-jxzn.onrender.com/\n2. NovaQuest AI — https://novaquest-web.onrender.com/\n3. SmartHire Enterprise — https://smarthire-web-xba5.onrender.com/\n4. YouTube AI Agent • 5. AI Blog Generation Agent • 6. GreenClassify • 7. Restaurant Recommendation System.\nKisi bhi project ka naam likhkar uska detail stack pooch sakte hain!",
  },
  {
    id: 'experience',
    patterns: [
      'experience',
      'intern',
      'internship',
      'star softech',
      'aanchal',
      'champion',
      'salana',
      'work history',
      'company',
      'kaam',
    ],
    en: `Pratik worked for 11 months as a ${experience[0].role} at ${experience[0].company} (${experience[0].period}, ${experience[0].location}). He built the Aanchal Jewellery platform (https://aanchaljewellery.com/) end-to-end and contributed to Champion XI and Salana Pay using React.js, Tailwind CSS, FastAPI REST APIs, and MySQL.`,
    hi: `Pratik ne ${experience[0].company} (${experience[0].location}) me 11 months (${experience[0].period}) ${experience[0].role} ke roop me kaam kiya. Unhone Aanchal Jewellery (https://aanchaljewellery.com/) platform end-to-end build kiya aur Champion XI & Salana Pay par React.js, Tailwind CSS, FastAPI aur MySQL ke saath kaam kiya.`,
  },
  {
    id: 'education',
    patterns: [
      'education',
      'college',
      'university',
      'degree',
      'btech',
      'b.tech',
      'cse',
      'cgpa',
      'kolhapur',
      'd.y. patil',
      'dy patil',
      'hsc',
      'ssc',
      '12th',
      '10th',
      'padhai',
      'studied',
      'qualification',
    ],
    en: `Education:\n• ${education[0].degree} (2026, CGPA: 7.8) — ${education[0].institution}\n• HSC 12th (2022, 63.50%) — ${education[1].institution}\n• SSC 10th (2020, 75.60%) — ${education[2].institution}`,
    hi: `Pratik ki Education:\n• ${education[0].degree} (2026, CGPA: 7.8) — ${education[0].institution}\n• HSC 12th (2022, 63.50%) — ${education[1].institution}\n• SSC 10th (2020, 75.60%) — ${education[2].institution}`,
  },
  {
    id: 'certifications',
    patterns: [
      'certif',
      'badge',
      'smartbridge',
      'deloitte',
      'tata',
      'quantium',
      'ibm',
      'forage',
      'google cloud',
    ],
    en: `Pratik holds ${certifications.length} verified certifications:\n• Applied Data Science & Artificial Intelligence Programs (Google for Developers & SmartBridge)\n• 22 Google Cloud Skill Badges – Generative AI for Developers\n• Deloitte Data Analytics, TATA Cybersecurity Analyst & Quantium Data Analytics Job Simulations (Forage)\n• Introduction to Generative AI (IBM)`,
    hi: `Pratik ke paas ${certifications.length} verified certifications hain:\n• Applied Data Science & AI Programs (Google for Developers & SmartBridge)\n• 22 Google Cloud Generative AI Skill Badges\n• Deloitte, TATA & Quantium Job Simulations (Forage)\n• Introduction to Generative AI (IBM)`,
  },
  {
    id: 'skills_stack',
    patterns: [
      'skill',
      'stack',
      'tech',
      'technology',
      'technologies',
      'language',
      'python',
      'fastapi',
      'react',
      'docker',
      'database',
      'postgres',
      'mysql',
      'langchain',
      'langgraph',
      'rag',
    ],
    en: "Pratik's core tech stack:\n• AI & Agents: LangGraph, LangChain, LangSmith, MCP, RAG (pgvector + BM25, FAISS), Groq API, Gemini Embeddings, TensorFlow/CNN, scikit-learn\n• Backend & DB: Python, FastAPI, REST APIs, JWT, bcrypt, PostgreSQL (Neon/pgvector), MySQL (TiDB Cloud), SQLite\n• Frontend & DevOps: React.js, Tailwind CSS, Vite, Docker, Git/GitHub, Render",
    hi: "Pratik ka core tech stack:\n• AI & Agents: LangGraph, LangChain, LangSmith, MCP, RAG (pgvector + BM25, FAISS), Groq API, Gemini Embeddings, TensorFlow/CNN, scikit-learn\n• Backend & DB: Python, FastAPI, REST APIs, JWT, bcrypt, PostgreSQL (Neon/pgvector), MySQL (TiDB Cloud), SQLite\n• Frontend & DevOps: React.js, Tailwind CSS, Vite, Docker, Git/GitHub, Render",
  },
  {
    id: 'services',
    patterns: ['service', 'what can', 'offer', 'capabilities', 'can he build', 'kya kar sakte'],
    en: "Pratik builds end-to-end AI & Full-Stack systems: Full-Stack Apps (React.js + FastAPI + SQL), Agentic AI & RAG Workflows (LangGraph, MCP, pgvector, LangSmith), Secure REST APIs (JWT, bcrypt, OTP), and Dockerized Cloud Deployments on Render.",
    hi: "Pratik end-to-end AI aur Full-Stack products banate hain: React.js + FastAPI web apps, LangGraph + MCP multi-agent & hybrid RAG systems, secure JWT/OTP REST APIs, aur Dockerized cloud deployments.",
  },
  {
    id: 'about_intro',
    patterns: ['about', 'who is pratik', 'tell me about', 'intro', 'summary', 'profile', 'pratik'],
    en: "Pratik Patil is an AI Engineer & Python Full-Stack Developer who ships end-to-end AI products—including a multilingual hybrid RAG platform (NovaQuest AI), a stateful LangGraph agent with vision/voice/MCP tools (SmartChat AI), and an ATS recruitment platform (SmartHire Enterprise)—backed by 11 months of internship experience at Star Softech and a B.Tech in CSE (2026, CGPA 7.8).",
    hi: "Pratik Patil ek AI Engineer & Python Full-Stack Developer hain jo end-to-end live AI products ship karte hain—jaise NovaQuest AI (hybrid RAG), SmartChat AI (LangGraph + MCP agent), aur SmartHire Enterprise (ATS platform). Unke paas Star Softech ka 11 months experience aur B.Tech CSE (2026, CGPA 7.8) degree hai.",
  },
  {
    id: 'contact',
    patterns: [
      'contact',
      'hire',
      'email',
      'mail',
      'phone',
      'call',
      'whatsapp',
      'number',
      'github',
      'location',
      'hubli',
      'reach',
      'join',
      'available',
      'availability',
      'sampark',
      'resume',
    ],
    en: `You can reach Pratik directly:\n• Email: ${personalInfo.email}\n• Phone / WhatsApp: ${personalInfo.phone}\n• GitHub: ${personalInfo.socials.github}\n• Location: ${personalInfo.location} (Immediate joiner & open to collaborations!)`,
    hi: `Aap Pratik se directly connect kar sakte hain:\n• Email: ${personalInfo.email}\n• Phone / WhatsApp: ${personalInfo.phone}\n• GitHub: ${personalInfo.socials.github}\n• Location: ${personalInfo.location} (Immediate joiner & collaborations ke liye available!)`,
  },
];

export function getAuraReply(userText) {
  const lower = userText.trim().toLowerCase();
  const isHi = detectHinglish(userText);

  let bestIntent = null;
  let bestScore = 0;

  for (const intent of INTENTS) {
    const score = countMatches(lower, intent.patterns);
    if (score > bestScore) {
      bestScore = score;
      bestIntent = intent;
    }
  }

  if (bestIntent && bestScore > 0) {
    return isHi ? bestIntent.hi : bestIntent.en;
  }

  return isHi
    ? `Main aapko Pratik ke Live Projects (SmartChat AI, NovaQuest AI, SmartHire), Tech Stack, Star Softech Experience, Education (B.Tech CSE, 7.8 CGPA), Certifications ya Contact details ke baare me exact info de sakti hoon. Neeche diye chips par click karein ya koi specific sawaal poochein!`
    : `I can help with specific details about Pratik's 3 Live Projects (SmartChat AI, NovaQuest AI, SmartHire), Tech Stack, Star Softech Experience, B.Tech CSE Education, 7 Certifications, or Contact info. Try clicking one of the quick topic chips below!`;
}
