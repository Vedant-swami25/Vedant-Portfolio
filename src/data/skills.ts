export type SkillIconKey = 'code' | 'brain' | 'sparkles' | 'layers' | 'database';

export type SkillCategoryId =
  | 'programming'
  | 'machine-learning'
  | 'genai-llm'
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
    items: ['Python', 'JavaScript', 'TypeScript', 'SQL'],
  },
  {
    id: 'machine-learning',
    index: '02',
    title: 'MACHINE LEARNING',
    shortLabel: 'Machine Learning',
    icon: 'brain',
    color: '#e4c590',
    items: [
      'PyTorch',
      'OpenCV',
      'NumPy',
      'Pandas',
      'Deep Learning',
      'Machine Learning',
      'Transfer Learning',
      'Computer Vision',
    ],
  },
  {
    id: 'genai-llm',
    index: '03',
    title: 'GENERATIVE AI & LLM',
    shortLabel: 'GenAI & LLM',
    icon: 'sparkles',
    color: '#cfa668',
    items: [
      'Generative AI',
      'LLM Integration',
      'Prompt Engineering',
      'AI Agents',
      'NVIDIA Nemotron',
      'Hugging Face',
    ],
  },
  {
    id: 'development',
    index: '04',
    title: 'DEVELOPMENT',
    shortLabel: 'Development',
    icon: 'layers',
    color: '#d8be96',
    items: ['React', 'FastAPI', 'Node.js', 'REST APIs'],
  },
  {
    id: 'databases-tools',
    index: '05',
    title: 'DATABASES & TOOLS',
    shortLabel: 'Data & Tools',
    icon: 'database',
    color: '#b0895c',
    items: ['PostgreSQL', 'MongoDB', 'Git', 'GitHub', 'Jupyter Notebook', 'VS Code'],
  },
];

// Distributed across 3 concentric orbital rings around the glowing central selected skill
export const constellationNodes: ConstellationNode[] = [
  // Inner Ring (1) — Core AI/ML pillars
  { id: 'pytorch', label: 'PyTorch', shortTag: 'PT', categoryId: 'machine-learning', description: 'Deep learning framework powering model training, evaluation, and EfficientNetV2-S workflows.', ring: 1, angleDeg: 215, size: 'lg' },
  { id: 'python', label: 'Python', shortTag: 'PY', categoryId: 'programming', description: 'Primary language for ML modeling, experimentation, data workflows, and FastAPI backends.', ring: 1, angleDeg: 140, size: 'lg' },
  { id: 'genai', label: 'Generative AI', shortTag: 'GEN', categoryId: 'genai-llm', description: 'Building practical applications powered by foundation and generative models.', ring: 1, angleDeg: 325, size: 'lg' },
  { id: 'nemotron', label: 'NVIDIA Nemotron', shortTag: 'NV', categoryId: 'genai-llm', description: 'Primary reasoning model powering PayPilot AI orchestration and EduMentorAI.', ring: 1, angleDeg: 38, size: 'lg' },
  { id: 'ml', label: 'Machine Learning', shortTag: 'ML', categoryId: 'machine-learning', description: 'Supervised learning pipelines, experimentation, validation, and applied prediction.', ring: 1, angleDeg: 270, size: 'md' },
  { id: 'react', label: 'React', shortTag: 'RX', categoryId: 'development', description: 'Component-driven interactive web applications and creative frontend experiences.', ring: 1, angleDeg: 92, size: 'md' },

  // Middle Ring (2) — Specialized frameworks & LLM engineering
  { id: 'dl', label: 'Deep Learning', shortTag: 'DL', categoryId: 'machine-learning', description: 'Neural network architectures and representation learning for complex data.', ring: 2, angleDeg: 250, size: 'md' },
  { id: 'cv', label: 'Computer Vision', shortTag: 'CV', categoryId: 'machine-learning', description: 'Image classification and visual intelligence systems such as plant disease detection.', ring: 2, angleDeg: 205, size: 'md' },
  { id: 'opencv', label: 'OpenCV', shortTag: 'OCV', categoryId: 'machine-learning', description: 'Image preprocessing, frame manipulation, and computer vision utilities.', ring: 2, angleDeg: 170, size: 'sm' },
  { id: 'typescript', label: 'TypeScript', shortTag: 'TS', categoryId: 'programming', description: 'Strongly typed frontend and application engineering for maintainable web interfaces.', ring: 2, angleDeg: 122, size: 'md' },
  { id: 'fastapi', label: 'FastAPI', shortTag: 'FA', categoryId: 'development', description: 'High-speed Python API backend serving trained ML inference models like CropDoctor AI.', ring: 2, angleDeg: 78, size: 'md' },
  { id: 'llm', label: 'LLM Integration', shortTag: 'LLM', categoryId: 'genai-llm', description: 'Multi-provider model integration, structured prompting, and reliable API orchestration.', ring: 2, angleDeg: 18, size: 'md' },
  { id: 'agents', label: 'AI Agents', shortTag: 'AG', categoryId: 'genai-llm', description: 'Designing reasoning-driven workflows that coordinate tools and external APIs.', ring: 2, angleDeg: 342, size: 'sm' },
  { id: 'hf', label: 'Hugging Face', shortTag: 'HF', categoryId: 'genai-llm', description: 'Exploring open-weight models, tokenizers, and pretrained ML ecosystems.', ring: 2, angleDeg: 300, size: 'md' },

  // Outer Ring (3) — Supporting stack, databases & tooling
  { id: 'transfer', label: 'Transfer Learning', shortTag: 'TL', categoryId: 'machine-learning', description: 'Adapting pretrained vision backbones to specialized high-accuracy domains.', ring: 3, angleDeg: 230, size: 'sm' },
  { id: 'numpy', label: 'NumPy', shortTag: 'NP', categoryId: 'machine-learning', description: 'Numerical array computation powering mathematical and ML pipelines.', ring: 3, angleDeg: 262, size: 'sm' },
  { id: 'pandas', label: 'Pandas', shortTag: 'PD', categoryId: 'machine-learning', description: 'Tabular dataset preparation, cleaning, inspection, and exploratory analysis.', ring: 3, angleDeg: 288, size: 'sm' },
  { id: 'prompt', label: 'Prompt Engineering', shortTag: 'PR', categoryId: 'genai-llm', description: 'Crafting structured instructions for grounded, curriculum-aligned outputs.', ring: 3, angleDeg: 318, size: 'sm' },
  { id: 'javascript', label: 'JavaScript', shortTag: 'JS', categoryId: 'programming', description: 'Core web scripting across interactive UIs, API clients, and Node.js services.', ring: 3, angleDeg: 148, size: 'sm' },
  { id: 'sql', label: 'SQL', shortTag: 'SQL', categoryId: 'programming', description: 'Relational querying and structured data manipulation for backend storage.', ring: 3, angleDeg: 182, size: 'sm' },
  { id: 'nodejs', label: 'Node.js', shortTag: 'ND', categoryId: 'development', description: 'Server-side JavaScript runtime for APIs, orchestration, and full-stack tooling.', ring: 3, angleDeg: 108, size: 'sm' },
  { id: 'rest', label: 'REST APIs', shortTag: 'API', categoryId: 'development', description: 'Designing and consuming clean HTTP endpoints across services and AI providers.', ring: 3, angleDeg: 64, size: 'sm' },
  { id: 'postgresql', label: 'PostgreSQL', shortTag: 'PG', categoryId: 'databases-tools', description: 'Relational database design for structured application and product data.', ring: 3, angleDeg: 36, size: 'sm' },
  { id: 'mongodb', label: 'MongoDB', shortTag: 'MG', categoryId: 'databases-tools', description: 'Flexible document storage for rapidly evolving full-stack applications.', ring: 3, angleDeg: 8, size: 'sm' },
  { id: 'git', label: 'Git', shortTag: 'GIT', categoryId: 'databases-tools', description: 'Distributed version control, branching workflows, and collaborative history tracking.', ring: 3, angleDeg: 348, size: 'sm' },
  { id: 'github', label: 'GitHub', shortTag: 'GH', categoryId: 'databases-tools', description: 'Code hosting, collaboration, issue tracking, and project showcase workflows.', ring: 3, angleDeg: 202, size: 'sm' },
  { id: 'jupyter', label: 'Jupyter Notebook', shortTag: 'JP', categoryId: 'databases-tools', description: 'Interactive experimentation environment for model prototyping and data exploration.', ring: 3, angleDeg: 244, size: 'sm' },
  { id: 'vscode', label: 'VS Code', shortTag: 'VS', categoryId: 'databases-tools', description: 'Primary code editor for full-stack development, Python ML, and debugging.', ring: 3, angleDeg: 86, size: 'sm' },
];
