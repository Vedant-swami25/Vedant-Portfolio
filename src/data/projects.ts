export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  features: string[];
  technologies: string[];
  highlightMetric?: {
    value: string;
    label: string;
  };
  imageLabel: string;
  imageUrl?: string;
  imageAlt?: string;
  deployed?: boolean;
  repoUrl?: string;
  liveUrl?: string;
}

export const projects: ProjectItem[] = [
  {
    id: 'cropdoctor-ai',
    index: '01',
    title: 'CropDoctor AI',
    subtitle: 'Computer Vision · Plant Disease Detection',
    description:
      'Plant disease detection system powered by EfficientNetV2-S with PyTorch and transfer learning, trained on the PlantVillage dataset and served through a FastAPI backend.',
    features: [
      'EfficientNetV2-S architecture',
      'PyTorch & transfer learning',
      '54,305 PlantVillage images',
      '38 disease classes',
      '99.63% validation accuracy',
      'FastAPI backend',
    ],
    technologies: ['PyTorch', 'EfficientNetV2-S', 'Transfer Learning', 'FastAPI', 'Computer Vision'],
    highlightMetric: {
      value: '99.63%',
      label: 'Validation Accuracy',
    },
    imageLabel: 'CropDoctor AI — Image Placeholder',
  },
  {
    id: 'paypilot-ai',
    index: '02',
    title: 'PayPilot AI',
    subtitle: 'Multi-LLM · Payment Assistant',
    description:
      'AI-powered payment assistant integrating PayPal with intelligent API orchestration, using NVIDIA Nemotron as the primary reasoning model alongside Mistral and Groq.',
    features: [
      'PayPal integration',
      'NVIDIA Nemotron primary reasoning model',
      'Mistral & Groq supporting providers',
      'Intelligent API orchestration',
    ],
    technologies: ['NVIDIA Nemotron', 'Mistral', 'Groq', 'PayPal API', 'API Orchestration'],
    imageLabel: 'PayPilot AI — Image Placeholder',
    repoUrl: 'https://github.com/Vedant-swami25/PayPilot-AI',
  },
  {
    id: 'edumentor-ai',
    index: '03',
    title: 'EduMentorAI',
    subtitle: 'Generative AI · Education Platform',
    description:
      'AI-powered education platform built on an NVIDIA Nemotron-based architecture to deliver personalized learning assistance and curriculum-aligned guidance.',
    features: [
      'Personalized learning assistance',
      'Curriculum-aligned guidance',
      'NVIDIA Nemotron-based architecture',
    ],
    technologies: ['NVIDIA Nemotron', 'Generative AI', 'LLM Integration', 'Prompt Engineering'],
    imageLabel: 'EduMentorAI — Image Placeholder',
    repoUrl: 'https://github.com/Vedant-swami25/EduMentor-AI',
  },
  {
    id: 'autobuddy',
    index: '04',
    title: 'AutoBuddy',
    subtitle: 'Full-Stack · Automotive Service Platform',
    description:
      'Deployed automotive service platform connecting users with verified garages, complete with booking management, real-time tracking, and an interactive 3D vehicle viewer.',
    features: [
      'Garage verification',
      'Booking management',
      'Real-time tracking',
      'Interactive 3D vehicle viewer',
      'Deployed project',
    ],
    technologies: ['Full-Stack', 'Booking System', 'Real-Time Tracking', '3D Vehicle Viewer'],
    deployed: true,
    imageLabel: 'AutoBuddy — Image Placeholder',
    repoUrl: 'https://github.com/Vedant-swami25/AutoBuddy',
    liveUrl: 'https://autobuddy-ashy.vercel.app',
  },
];
