export type SkillIconKey = 'code' | 'brain' | 'sparkles' | 'layers' | 'database';

export type SkillCategoryId =
  | 'programming'
  | 'machine-learning'
  | 'genai-llm'
  | 'nlp'
  | 'development'
  | 'databases-tools';

export interface SkillCategory {
  id: SkillCategoryId;
  index: string;
  title: string;
  shortLabel: string;
  icon: SkillIconKey;
  color: string;
  items: string[];
}

export interface ConstellationNode {
  id: string;
  label: string;
  shortTag: string;
  categoryId: SkillCategoryId;
  description: string;
  ring: 1 | 2 | 3;
  angleDeg: number; // angle on orbital ellipse
  size: 'lg' | 'md' | 'sm';
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'programming',
    index: '01',
    title: 'PROGRAMMING',
    shortLabel: 'Programming',
    icon: 'code',
    color: '#f3dfc0',
    items: ['JavaScript', 'Python', 'SQL', 'TypeScript'],
  },
  {
    id: 'machine-learning',
    index: '02',
    title: 'ARTIFICIAL INTELLIGENCE & ML',
    shortLabel: 'AI & ML',
    icon: 'brain',
    color: '#e4c590',
    items: [
      'Artificial Intelligence',
      'Machine Learning (ML)',
      'Deep Learning (DL)',
      'Computer Vision',
      'Transfer Learning',
      'PyTorch',
      'NumPy',
      'OpenCV',
      'Pandas',
    ],
  },
  {
    id: 'genai-llm',
    index: '03',
    title: 'GENERATIVE AI & LLMs',
    shortLabel: 'GenAI & LLMs',
    icon: 'sparkles',
    color: '#cfa668',
    items: [
      'Generative AI',
      'Large Language Models (LLMs)',
      'Prompt Engineering',
      'AI Agents',
      'Retrieval-Augmented Generation (RAG)',
      'LLM Integration',
      'NVIDIA Nemotron',
    ],
  },
  {
    id: 'nlp',
    index: '04',
    title: 'NLP',
    shortLabel: 'NLP',
    icon: 'brain',
    color: '#e8cfa3',
    items: ['Natural Language Processing (NLP)', 'Text Processing'],
  },
  {
    id: 'development',
    index: '05',
    title: 'DEVELOPMENT',
    shortLabel: 'Development',
    icon: 'layers',
    color: '#d8be96',
    items: ['FastAPI', 'React', 'Next.js', 'Node.js', 'Express', 'REST APIs'],
  },
  {
    id: 'databases-tools',
    index: '06',
    title: 'DATA & TOOLS',
    shortLabel: 'Data & Tools',
    icon: 'database',
    color: '#b0895c',
    items: ['MongoDB', 'PostgreSQL', 'pgvector', 'Git', 'GitHub', 'Jupyter Notebook', 'VS Code'],
  },
];

// Distributed across 3 concentric orbital rings around the glowing central selected skill
export const constellationNodes: ConstellationNode[] = [
  // Inner Ring (1) — 6 Core AI/ML pillars (spaced every 60°)
  { id: 'pytorch', label: 'PyTorch', shortTag: 'PT', categoryId: 'machine-learning', description: 'Deep learning framework powering EfficientNetV2-S training, evaluation, and transfer learning in CropDoctor AI.', ring: 1, angleDeg: 215, size: 'lg' },
  { id: 'python', label: 'Python', shortTag: 'PY', categoryId: 'programming', description: 'Primary language for ML modeling, experimentation, data workflows, and FastAPI backends.', ring: 1, angleDeg: 155, size: 'lg' },
  { id: 'genai', label: 'Generative AI', shortTag: 'GEN', categoryId: 'genai-llm', description: 'Building practical AI-powered applications using foundation models, RAG, and orchestration.', ring: 1, angleDeg: 335, size: 'lg' },
  { id: 'rag', label: 'RAG', shortTag: 'RAG', categoryId: 'genai-llm', description: 'Retrieval-Augmented Generation — document-based RAG pipeline with page citations built into EduMentorAI using PostgreSQL (pgvector).', ring: 1, angleDeg: 35, size: 'lg' },
  { id: 'ml', label: 'Machine Learning', shortTag: 'ML', categoryId: 'machine-learning', description: 'Model training, experimentation, evaluation, and applied prediction workflows.', ring: 1, angleDeg: 275, size: 'md' },
  { id: 'react', label: 'React', shortTag: 'RX', categoryId: 'development', description: 'Component-driven frontend engineering used in PayPilot AI and interactive web interfaces.', ring: 1, angleDeg: 95, size: 'md' },

  // Middle Ring (2) — 10 Specialized frameworks & LLM engineering (spaced every 36°)
  { id: 'ai', label: 'Artificial Intelligence', shortTag: 'AI', categoryId: 'machine-learning', description: 'Core foundation across autonomous intelligent systems, reasoning, and applied AI builds.', ring: 2, angleDeg: 270, size: 'md' },
  { id: 'dl', label: 'Deep Learning', shortTag: 'DL', categoryId: 'machine-learning', description: 'Neural network architectures and representation learning for complex vision and language tasks.', ring: 2, angleDeg: 234, size: 'md' },
  { id: 'cv', label: 'Computer Vision', shortTag: 'CV', categoryId: 'machine-learning', description: 'Image classification and visual intelligence systems such as plant disease detection.', ring: 2, angleDeg: 198, size: 'md' },
  { id: 'opencv', label: 'OpenCV', shortTag: 'OCV', categoryId: 'machine-learning', description: 'Image preprocessing, frame manipulation, and computer vision utilities.', ring: 2, angleDeg: 162, size: 'sm' },
  { id: 'typescript', label: 'TypeScript', shortTag: 'TS', categoryId: 'programming', description: 'Strongly typed frontend and application engineering for maintainable web interfaces.', ring: 2, angleDeg: 126, size: 'md' },
  { id: 'fastapi', label: 'FastAPI', shortTag: 'FA', categoryId: 'development', description: 'High-speed Python backend powering EduMentorAI, CropDoctor AI inference, and PayPilot AI.', ring: 2, angleDeg: 90, size: 'md' },
  { id: 'nemotron', label: 'NVIDIA Nemotron', shortTag: 'NV', categoryId: 'genai-llm', description: 'Model routed alongside Mistral and Groq with retries, timeouts, and fallbacks in EduMentorAI.', ring: 2, angleDeg: 54, size: 'md' },
  { id: 'llm', label: 'LLM Integration', shortTag: 'LLM', categoryId: 'genai-llm', description: 'Integrating large language models with retries, timeouts, fallbacks, and structured prompts.', ring: 2, angleDeg: 18, size: 'md' },
  { id: 'agents', label: 'AI Agents', shortTag: 'AG', categoryId: 'genai-llm', description: 'Multi-agent orchestration — including the seven-agent shopping assistant in PayPilot AI.', ring: 2, angleDeg: 342, size: 'md' },
  { id: 'nlp', label: 'NLP', shortTag: 'NLP', categoryId: 'nlp', description: 'Natural Language Processing — language understanding, text processing, and document-grounded workflows.', ring: 2, angleDeg: 306, size: 'md' },

  // Outer Ring (3) — 19 Supporting stack, databases & tooling (evenly spaced ~19°)
  { id: 'mongodb', label: 'MongoDB', shortTag: 'MG', categoryId: 'databases-tools', description: 'Document database used in the deployed AutoBuddy platform.', ring: 3, angleDeg: 0, size: 'sm' },
  { id: 'pgvector', label: 'pgvector', shortTag: 'VEC', categoryId: 'databases-tools', description: 'Vector similarity search extension in PostgreSQL powering RAG in EduMentorAI.', ring: 3, angleDeg: 19, size: 'sm' },
  { id: 'postgresql', label: 'PostgreSQL', shortTag: 'PG', categoryId: 'databases-tools', description: 'Relational database powering EduMentorAI and PayPilot AI.', ring: 3, angleDeg: 38, size: 'sm' },
  { id: 'rest', label: 'REST APIs', shortTag: 'API', categoryId: 'development', description: 'Designing and consuming clean HTTP endpoints across services and AI providers.', ring: 3, angleDeg: 57, size: 'sm' },
  { id: 'express', label: 'Express', shortTag: 'EX', categoryId: 'development', description: 'Minimal Node.js web framework used to build REST services for AutoBuddy.', ring: 3, angleDeg: 76, size: 'sm' },
  { id: 'nodejs', label: 'Node.js', shortTag: 'ND', categoryId: 'development', description: 'Server-side JavaScript runtime powering the AutoBuddy backend.', ring: 3, angleDeg: 95, size: 'sm' },
  { id: 'nextjs', label: 'Next.js', shortTag: 'NX', categoryId: 'development', description: 'React framework used for the personalized tutoring frontend in EduMentorAI.', ring: 3, angleDeg: 114, size: 'sm' },
  { id: 'javascript', label: 'JavaScript', shortTag: 'JS', categoryId: 'programming', description: 'Core web scripting across interactive UIs, API clients, and Node.js services.', ring: 3, angleDeg: 133, size: 'sm' },
  { id: 'sql', label: 'SQL', shortTag: 'SQL', categoryId: 'programming', description: 'Relational querying and structured data manipulation across PostgreSQL backends.', ring: 3, angleDeg: 152, size: 'sm' },
  { id: 'jupyter', label: 'Jupyter Notebook', shortTag: 'JP', categoryId: 'databases-tools', description: 'Interactive experimentation environment for model prototyping and data exploration.', ring: 3, angleDeg: 171, size: 'sm' },
  { id: 'github', label: 'GitHub', shortTag: 'GH', categoryId: 'databases-tools', description: 'Code hosting, collaboration, issue tracking, and project showcase workflows.', ring: 3, angleDeg: 190, size: 'sm' },
  { id: 'transfer', label: 'Transfer Learning', shortTag: 'TL', categoryId: 'machine-learning', description: 'Adapting pretrained vision backbones like EfficientNetV2-S to specialized datasets.', ring: 3, angleDeg: 209, size: 'sm' },
  { id: 'numpy', label: 'NumPy', shortTag: 'NP', categoryId: 'machine-learning', description: 'Numerical array computation powering mathematical and ML pipelines.', ring: 3, angleDeg: 228, size: 'sm' },
  { id: 'pandas', label: 'Pandas', shortTag: 'PD', categoryId: 'machine-learning', description: 'Tabular dataset preparation, cleaning, inspection, and exploratory analysis.', ring: 3, angleDeg: 247, size: 'sm' },
  { id: 'llms', label: 'LLMs', shortTag: 'LM', categoryId: 'genai-llm', description: 'Large Language Models — foundation language models for tutoring, orchestration, and reasoning.', ring: 3, angleDeg: 266, size: 'sm' },
  { id: 'prompt', label: 'Prompt Engineering', shortTag: 'PR', categoryId: 'genai-llm', description: 'Crafting structured instructions for grounded, citation-backed model outputs.', ring: 3, angleDeg: 285, size: 'sm' },
  { id: 'text-proc', label: 'Text Processing', shortTag: 'TXT', categoryId: 'nlp', description: 'Document chunking, cleaning, and preparation for NLP and RAG pipelines.', ring: 3, angleDeg: 304, size: 'sm' },
  { id: 'git', label: 'Git', shortTag: 'GIT', categoryId: 'databases-tools', description: 'Distributed version control, branching workflows, and collaborative history tracking.', ring: 3, angleDeg: 323, size: 'sm' },
  { id: 'vscode', label: 'VS Code', shortTag: 'VS', categoryId: 'databases-tools', description: 'Primary code editor for full-stack development, Python ML, and debugging.', ring: 3, angleDeg: 342, size: 'sm' },
];
