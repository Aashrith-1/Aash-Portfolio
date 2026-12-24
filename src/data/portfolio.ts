export interface CapabilityItem {
  number: string;
  name: string;
  description: string;
  tools: string[];
}

export interface ProjectMetric {
  value: string;
  label: string;
}

export interface ProjectItem {
  id: string;
  number: string;
  category: string;
  domain: 'ai-cv' | 'data-ml' | 'fullstack-ai';
  name: string;
  tagline: string;
  summary: string;
  highlights: string[];
  stack: string[];
  metrics: ProjectMetric[];
  mainImage: string;
  mainImageAlt: string;
  detailImage: string;
  detailImageAlt: string;
  githubUrl?: string;
  liveDemoUrl?: string;
}

export interface EducationItem {
  institution: string;
  degree: string;
  location: string;
  period: string;
  detail?: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
}

export interface LeadershipItem {
  organization: string;
  role: string;
}

export interface MarqueeTile {
  id: string;
  kind: 'image' | 'stat';
  image?: string;
  alt?: string;
  label: string;
  sublabel: string;
  metric?: string;
}

export const ASSETS = {
  heroPortrait: '/src/assets/images/hero_aashrith_3d_portrait_1798080210011.jpg',
  cognitiveAgent: '/src/assets/images/project_cognitive_agent_main_1798080212171.jpg',
  spaceDebris: '/src/assets/images/project_space_debris_main_1798080210982.jpg',
  thyroAi: '/src/assets/images/project_thyroai_main_1798080211861.jpg',
  pipelineDetail: '/src/assets/images/project_pipeline_detail_1798080210839.jpg',
  neuralDetail: '/src/assets/images/project_neural_detail_1798080212705.jpg',
  resumePdf: '/resume/Aashrith_Pandala_Resume.pdf',
} as const;

export const PROFILE = {
  fullName: 'Aashrith Pandala',
  firstName: 'aashrith',
  roleLine: 'an ai, data & software engineer crafting intelligent, scalable and production-ready systems',
  location: 'Buffalo, NY',
  phone: '(716) 750-4590',
  phoneHref: 'tel:+17167504590',
  email: 'aashrithpandala@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/aashrith-pandala-2b7a34271',
  githubUrl: 'https://github.com/Aashrith-1',
  portfolioUrl: 'https://aash-portfolio-two.vercel.app/',
  resumeUrl: ASSETS.resumePdf,
  aboutParagraph:
    "Pursuing my M.S. in Computer Science at the University at Buffalo, I build across AI/ML, computer vision, generative AI, scalable data pipelines, and interactive 3D web experiences. I love turning complex research into reliable, human-centered products that stand out. Let's build something extraordinary together!",
};

export const MARQUEE_ROW_ONE: MarqueeTile[] = [
  {
    id: 'r1-1',
    kind: 'image',
    image: ASSETS.spaceDebris,
    alt: 'Space debris orbital decay trajectory visualization around Earth',
    label: 'Space Debris Risk',
    sublabel: 'Three.js Orbit Engine',
  },
  {
    id: 'r1-2',
    kind: 'stat',
    metric: '0.984',
    label: 'High-Risk F1 Score',
    sublabel: 'Spark Logistic Regression',
  },
  {
    id: 'r1-3',
    kind: 'image',
    image: ASSETS.cognitiveAgent,
    alt: 'Optical iris and head-pose tracking visualization',
    label: 'Cognitive Agent',
    sublabel: 'OpenCV & MediaPipe',
  },
  {
    id: 'r1-4',
    kind: 'stat',
    metric: '4,813',
    label: 'Validated Orbits',
    sublabel: 'of 5,000 Bronze–Silver–Gold',
  },
  {
    id: 'r1-5',
    kind: 'image',
    image: ASSETS.neuralDetail,
    alt: 'Abstract frosted glass neural network nodes sculpture',
    label: 'Generative AI',
    sublabel: 'Gemini & Claude APIs',
  },
];

export const MARQUEE_ROW_TWO: MarqueeTile[] = [
  {
    id: 'r2-1',
    kind: 'image',
    image: ASSETS.pipelineDetail,
    alt: 'Bronze Silver Gold layered data lakehouse prism architecture',
    label: 'Delta Lake ETL',
    sublabel: 'Databricks & PySpark',
  },
  {
    id: 'r2-2',
    kind: 'stat',
    metric: '5-Fold',
    label: 'Cross-Validation',
    sublabel: '80/20 Stratified Split',
  },
  {
    id: 'r2-3',
    kind: 'image',
    image: ASSETS.thyroAi,
    alt: 'Titanium smartphone showing ThyroAI biometric analytics',
    label: 'ThyroAI Mobile',
    sublabel: 'Expo & React Native',
  },
  {
    id: 'r2-4',
    kind: 'stat',
    metric: 'MAR',
    label: 'Hands-Free Control',
    sublabel: 'Hybrid Iris + Voice OS',
  },
  {
    id: 'r2-5',
    kind: 'image',
    image: ASSETS.spaceDebris,
    alt: 'Orbital paths over Earth atmosphere',
    label: 'Interactive 3D Web',
    sublabel: 'Three.js & React.js',
  },
];

export const CAPABILITIES: CapabilityItem[] = [
  {
    number: '01',
    name: 'AI & Computer Vision',
    description:
      'Building real-time perception and ML pipelines — from iris and head-pose tracking with OpenCV and MediaPipe to Random Forest and CNN models for clinical and scientific classification.',
    tools: ['Python', 'scikit-learn', 'OpenCV', 'MediaPipe', 'CNNs'],
  },
  {
    number: '02',
    name: 'Generative AI & Agents',
    description:
      'Designing voice- and context-driven AI workflows with Gemini API, Anthropic Claude API, function calling, LangChain, and local Ollama models backed by secure serverless proxies.',
    tools: ['Gemini API', 'Claude API', 'Function Calling', 'LangChain', 'Ollama'],
  },
  {
    number: '03',
    name: 'Data Engineering & Cloud',
    description:
      'Engineering Bronze–Silver–Gold ETL pipelines on Databricks using Apache Spark, PySpark, Spark MLlib, and Delta Lake with physics-based data validation and AWS cloud foundations.',
    tools: ['Apache Spark', 'PySpark', 'Delta Lake', 'Databricks', 'AWS'],
  },
  {
    number: '04',
    name: 'Full-Stack & Mobile Apps',
    description:
      'Shipping responsive web and cross-platform mobile applications using React.js, React Native, Expo, Streamlit, and Netlify Functions with MySQL and MongoDB persistence.',
    tools: ['React.js', 'React Native', 'Expo', 'Netlify Functions', 'SQL'],
  },
  {
    number: '05',
    name: '3D & Interactive Web',
    description:
      'Crafting interactive Three.js visualizations and smooth client-side inference interfaces that translate complex predictive analytics into intuitive visual experiences.',
    tools: ['Three.js', 'JavaScript', 'HTML / CSS', 'UI/UX Design'],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    institution: 'University at Buffalo, State University of New York',
    degree: 'M.S. in Computer Science and Engineering',
    location: 'Buffalo, NY',
    period: 'Aug. 2026 – Present',
  },
  {
    institution: 'Sreenidhi Institute of Science and Technology',
    degree: 'Bachelor of Engineering in Computer Science',
    location: 'Hyderabad, India',
    period: '2022 – 2026',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Programming Languages',
    items: ['Python', 'Java', 'C', 'C++', 'JavaScript', 'SQL'],
  },
  {
    category: 'AI / ML & Computer Vision',
    items: [
      'scikit-learn',
      'Pandas',
      'NumPy',
      'Random Forest',
      'Regression',
      'CNNs',
      'NLP',
      'OpenCV',
      'MediaPipe',
      'PyAutoGUI',
      'Feature Engineering',
    ],
  },
  {
    category: 'Generative AI',
    items: ['LLMs', 'Gemini API', 'Anthropic Claude API', 'Function Calling', 'LangChain', 'Ollama'],
  },
  {
    category: 'Data Engineering & Cloud',
    items: [
      'Apache Spark',
      'PySpark',
      'Spark MLlib',
      'Delta Lake',
      'Databricks',
      'ETL',
      'AWS Fundamentals',
    ],
  },
  {
    category: 'Web & Mobile',
    items: [
      'HTML',
      'CSS',
      'React.js',
      'React Native',
      'Expo',
      'Three.js',
      'Streamlit',
      'Netlify Functions',
    ],
  },
  {
    category: 'Tools & Fundamentals',
    items: [
      'MySQL',
      'MongoDB',
      'Git',
      'GitHub',
      'Linux',
      'VS Code',
      'Jupyter',
      'Data Structures & Algorithms',
      'OOP',
      'Multithreading',
    ],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: 'Cloud Foundations and Architecture',
    issuer: 'AWS Academy (EduSkills / AICTE)',
  },
  {
    title: 'Google AI/ML Virtual Internship',
    issuer: 'EduSkills / AICTE',
  },
  {
    title: 'Machine Learning Using Python',
    issuer: 'Simplilearn',
  },
  {
    title: 'Technical Workshop Certificate',
    issuer: 'Remark Skill (IIT Hyderabad)',
  },
  {
    title: 'UI/UX Design Appreciation Certificate',
    issuer: 'SNIST',
  },
];

export const LEADERSHIP: LeadershipItem[] = [
  {
    organization: 'Street Cause',
    role: 'Volunteer Coordinator',
  },
  {
    organization: 'ICNSIET',
    role: 'Marketing Coordinator',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'cognitive-agent',
    number: '01',
    category: 'Computer Vision & GenAI',
    domain: 'ai-cv',
    name: 'Cognitive Multi-Modal Agent',
    tagline: 'Accessible hands-free computer control using iris tracking & Gemini 1.5 Flash',
    summary:
      'A real-time, hands-free desktop control interface combining hybrid iris/head-pose tracking, mouth-aspect-ratio (MAR) state latching, and voice-driven OS automation.',
    highlights: [
      'Developed a real-time, hands-free computer interface using Python, OpenCV, MediaPipe, and hybrid iris and head-pose tracking for cursor control.',
      'Implemented mouth aspect ratio (MAR) gesture-based state latching and integrated Gemini 1.5 Flash function calling with PyAutoGUI for voice-driven OS actions.',
      'Used multithreading and moving-average smoothing to reduce cursor jitter and improve responsiveness.',
    ],
    stack: ['Python', 'OpenCV', 'MediaPipe', 'Gemini 1.5 Flash', 'PyAutoGUI', 'Multithreading'],
    metrics: [
      { value: 'Real-Time', label: 'Hybrid iris + head-pose cursor' },
      { value: 'MAR Latch', label: 'Gesture-based state control' },
    ],
    mainImage: ASSETS.cognitiveAgent,
    mainImageAlt: '3D optical iris and head-pose tracking interface hardware visualization',
    detailImage: ASSETS.neuralDetail,
    detailImageAlt: 'Interconnected frosted glass neural network topology',
  },
  {
    id: 'space-debris',
    number: '02',
    category: 'Data Engineering & 3D ML',
    domain: 'data-ml',
    name: 'Space Debris Decay Risk',
    tagline: 'Databricks Bronze–Silver–Gold ETL pipeline & interactive Three.js orbit app',
    summary:
      'End-to-end orbital decay risk prediction combining physics-checked Spark data engineering with a browser-based Three.js orbital visualizer and local ML inference.',
    highlights: [
      'Co-developed a Bronze–Silver–Gold ETL pipeline on Databricks, applying physics-based quality checks to 5,000 synthetic orbital records and retaining 4,813 valid records.',
      'Evaluated Linear Regression, Logistic Regression, and Random Forest with an 80/20 stratified split and five-fold cross-validation; achieved 0.984 F1 for high-risk classification with Spark Logistic Regression.',
      'Co-built a client-side JavaScript application with local model training and inference, interactive Three.js orbit visualization, and risk assessment; deployed on Netlify.',
    ],
    stack: ['Apache Spark', 'PySpark', 'Delta Lake', 'Spark MLlib', 'Databricks', 'Three.js', 'JavaScript'],
    metrics: [
      { value: '0.984 F1', label: 'Spark Logistic Regression' },
      { value: '4,813 / 5,000', label: 'Validated orbital records' },
    ],
    mainImage: ASSETS.spaceDebris,
    mainImageAlt: 'Scientific 3D orbital decay trajectories around Earth atmosphere',
    detailImage: ASSETS.pipelineDetail,
    detailImageAlt: 'Three-tier Bronze Silver Gold lakehouse ETL prism model',
    githubUrl: 'https://github.com/Aashrith-1/space-debris-decay-risk',
    liveDemoUrl: 'https://space-debris-sav.netlify.app/',
  },
  {
    id: 'thyro-ai',
    number: '03',
    category: 'Healthcare AI & Mobile',
    domain: 'fullstack-ai',
    name: 'ThyroAI Health Analysis',
    tagline: 'Cross-platform Expo mobile app with Random Forest & multi-LLM chat proxy',
    summary:
      'AI-powered thyroid lab analysis platform spanning a Python Random Forest research prototype, an Expo / React Native mobile dashboard, and server-side LLM orchestration.',
    highlights: [
      'Developed a Random Forest research prototype in Python using clinical biomarkers, preprocessing, and feature engineering for thyroid disorder classification.',
      'Built a cross-platform Expo and React Native application with rule-based thyroid lab classification, a results dashboard, and context-aware AI chat.',
      'Integrated Gemini and Anthropic Claude APIs via a Netlify serverless proxy, keeping hosted API keys server-side and supporting fallback educational recommendations.',
    ],
    stack: ['React Native', 'Expo', 'Python', 'Random Forest', 'Gemini API', 'Claude API', 'Netlify Functions'],
    metrics: [
      { value: 'Dual LLM', label: 'Gemini + Claude serverless proxy' },
      { value: 'iOS / Android', label: 'Cross-platform Expo app' },
    ],
    mainImage: ASSETS.thyroAi,
    mainImageAlt: 'Titanium smartphone showing abstract ThyroAI health analytics dashboard',
    detailImage: ASSETS.neuralDetail,
    detailImageAlt: 'Smoked glass neural nodes symbolizing clinical biomarker modeling',
    githubUrl: 'https://github.com/Aashrith-1/thyroai',
    liveDemoUrl: 'https://thyro-ai.netlify.app/',
  },
];
