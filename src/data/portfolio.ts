export interface ProjectItem {
  title: string
  description: string
  technologies: string[]
  githubUrl?: string
  liveUrl?: string
  imageUrl?: string
}

export type SkillCategoryId = 'programming' | 'analytics' | 'tools' | 'exploring'

export interface SkillItem {
  name: string
  category: SkillCategoryId
  kind: string
  note: string
  icon: string
}

export const SITE_CONFIG = {
  name: 'Devendra Sahu',
  shortName: 'DS',
  location: 'Odisha, India',
  university: 'Chandigarh University',
  degree: 'Bachelor of Computer Applications (Honours)',
  specialization: 'Data Science',
  batch: '2025',
  graduation: '2029',
  email: 'devsahu3415@gmail.com',

  /**
   * PERSONAL LINKS — edit these values for permanent links.
   * Leave a URL as '' to keep its card in the honest "profile link placeholder" state.
   * Never fill these with guessed or invented handles.
   */
  linkedinUrl: 'https://www.linkedin.com/in/devendra-sahu-29b93b380',
  githubUrl: 'https://github.com/DEVENDRASAHU-18',

  /**
   * PROJECTS — intentionally empty. Add objects to this array when real projects
   * are ready; the Projects section automatically switches from its designed empty
   * state to a responsive showcase without a layout redesign.
   */
  projects: [] as ProjectItem[],
}

export const NAV_ITEMS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]

export const SKILL_CATEGORIES: { id: 'all' | SkillCategoryId; label: string; shortLabel: string }[] = [
  { id: 'all', label: 'All technologies', shortLabel: 'All' },
  { id: 'programming', label: 'Programming Languages', shortLabel: 'Languages' },
  { id: 'analytics', label: 'Data Science & Analytics', shortLabel: 'Data & Analytics' },
  { id: 'tools', label: 'Tools & Technologies', shortLabel: 'Tools' },
  { id: 'exploring', label: 'Currently Exploring', shortLabel: 'Exploring' },
]

export const SKILLS: SkillItem[] = [
  { name: 'Python', category: 'programming', kind: 'Language', note: 'My primary language for programming and data exploration.', icon: 'python' },
  { name: 'C', category: 'programming', kind: 'Language', note: 'Building foundations in structured programming and memory concepts.', icon: 'c' },
  { name: 'C++', category: 'programming', kind: 'Language', note: 'Practising object-oriented thinking and problem solving.', icon: 'cpp' },

  { name: 'NumPy', category: 'analytics', kind: 'Numerical computing', note: 'Working with arrays and numerical operations in Python.', icon: 'grid' },
  { name: 'Pandas', category: 'analytics', kind: 'Data manipulation', note: 'Exploring, cleaning, and structuring tabular data.', icon: 'table' },
  { name: 'Matplotlib', category: 'analytics', kind: 'Visualization', note: 'Turning datasets into clear plots and visual narratives.', icon: 'chart' },
  { name: 'Seaborn', category: 'analytics', kind: 'Statistical plots', note: 'Exploring patterns and distributions with statistical visuals.', icon: 'waves' },
  { name: 'Data Analysis', category: 'analytics', kind: 'Core practice', note: 'Asking better questions of data and looking for meaningful patterns.', icon: 'search' },

  { name: 'Jupyter Notebook', category: 'tools', kind: 'Interactive workspace', note: 'Combining code, outputs, and notes while experimenting.', icon: 'notebook' },
  { name: 'Git', category: 'tools', kind: 'Version control', note: 'Tracking changes and learning disciplined coding workflows.', icon: 'git' },
  { name: 'GitHub', category: 'tools', kind: 'Collaboration', note: 'Exploring repositories, collaboration, and code hosting.', icon: 'github' },
  { name: 'VS Code', category: 'tools', kind: 'Development environment', note: 'My everyday environment for writing and testing code.', icon: 'code' },

  { name: 'Machine Learning', category: 'exploring', kind: 'Exploring', note: 'Learning how models find patterns and make predictions from data.', icon: 'brain' },
  { name: 'Scikit-learn', category: 'exploring', kind: 'Exploring', note: 'Getting familiar with Python tools for machine learning workflows.', icon: 'nodes' },
  { name: 'SQL', category: 'exploring', kind: 'Exploring', note: 'Learning to query, filter, and summarize relational data.', icon: 'database' },
  { name: 'Data Engineering', category: 'exploring', kind: 'Future interest', note: 'Interested in how reliable data pipelines are designed and maintained.', icon: 'pipeline' },
  { name: 'Advanced Python', category: 'exploring', kind: 'Exploring', note: 'Deepening Python fundamentals beyond the basics.', icon: 'spark' },
]

export interface LearningTopic {
  id: string
  short: string
  title: string
  focus: string
  connection: string
  tag: string
  tagNote: string
}

export const LEARNING_TOPICS: LearningTopic[] = [
  { id: 'python', short: 'PY', title: 'Python Programming', tag: 'Current focus', focus: 'Strengthening core Python, clean logic, functions, and working with data libraries.', connection: 'Python is the foundation that connects scripting, analysis, and machine learning workflows.', tagNote: 'Language foundation' },
  { id: 'dsa', short: 'DS', title: 'Data Structures and Algorithms', tag: 'Foundations', focus: 'Practising how data is organized and how algorithmic choices affect efficiency.', connection: 'Clear problem-solving habits make data manipulation and model logic easier to reason about.', tagNote: 'Problem solving' },
  { id: 'analytics', short: 'DA', title: 'Data Analytics', tag: 'Current focus', focus: 'Exploring data cleaning, exploratory analysis, summary metrics, and visual storytelling.', connection: 'Analysis turns raw tables into observations that people can question and act on.', tagNote: 'Insight discovery' },
  { id: 'ml', short: 'ML', title: 'Machine Learning', tag: 'Exploring', focus: 'Learning core ML ideas, model training basics, and how to evaluate predictions honestly.', connection: 'ML extends data analysis from describing patterns to learning predictive patterns.', tagNote: 'Model building' },
  { id: 'sql', short: 'SQ', title: 'SQL and Databases', tag: 'Exploring', focus: 'Practising SELECT queries, joins, filtering, aggregation, and relational thinking.', connection: 'Real-world data often lives in relational databases long before it reaches a notebook.', tagNote: 'Data access' },
  { id: 'de', short: 'DE', title: 'Data Engineering', tag: 'Future direction', focus: 'Understanding data pipelines, storage concepts, and reliable data movement.', connection: 'Good analysis depends on clean, well-structured, and dependable data pipelines.', tagNote: 'Data systems' },
  { id: 'ps', short: 'PS', title: 'Problem Solving', tag: 'Ongoing habit', focus: 'Breaking larger questions into smaller experiments and learning from wrong turns.', connection: 'Curiosity finds the question; structured problem solving finds a workable path forward.', tagNote: 'Mindset' },
]

export const INTERESTS = [
  {
    id: 'tech',
    title: 'Exploring new technologies',
    description: 'Following new ideas in computing and trying out tools that change how we work with data.',
    icon: 'cpu',
    className: 'lg:col-span-5',
  },
  {
    id: 'skills',
    title: 'Learning new skills',
    description: 'Enjoying the process of starting unfamiliar topics, practising them, and connecting what I learn.',
    icon: 'sparkles',
    className: 'lg:col-span-7',
  },
  {
    id: 'places',
    title: 'Exploring new places',
    description: 'Curiosity does not stop at a screen. Discovering new surroundings, perspectives, and experiences keeps life fresh.',
    icon: 'compass',
    className: 'lg:col-span-6',
  },
  {
    id: 'friends',
    title: 'Spending time with friends',
    description: 'Unwinding, sharing conversations, and appreciating the people who make everyday moments memorable.',
    icon: 'users',
    className: 'lg:col-span-6',
  },
  {
    id: 'growth',
    title: 'Personal growth & self-improvement',
    description: 'Challenging myself to improve steadily — in character, habits, and capability — rather than chasing overnight leaps. Every skill, habit, and lesson adds to who I am becoming.',
    icon: 'trending',
    className: 'lg:col-span-12',
  },
] as const
