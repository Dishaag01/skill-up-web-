// Demo data for the Career Advisor application

export const demoUser = {
  name: "John Doe",
  email: "john.doe@example.com",
  profileScore: 8.5,
  skillLevel: "Advanced",
  goalsCompleted: 12,
  totalGoals: 20,
  careerProgress: 75
};

export const skillAssessmentQuestions = [
  {
    id: 1,
    question: "How would you rate your communication skills?",
    options: ["Beginner", "Intermediate", "Advanced", "Expert"],
    category: "Communication"
  },
  {
    id: 2,
    question: "What's your experience with project management?",
    options: ["None", "Basic", "Intermediate", "Advanced"],
    category: "Project Management"
  },
  {
    id: 3,
    question: "How comfortable are you with leadership roles?",
    options: ["Not comfortable", "Somewhat", "Comfortable", "Very comfortable"],
    category: "Leadership"
  },
  {
    id: 4,
    question: "Rate your problem-solving abilities:",
    options: ["Poor", "Fair", "Good", "Excellent"],
    category: "Problem Solving"
  },
  {
    id: 5,
    question: "How would you describe your teamwork skills?",
    options: ["Need improvement", "Average", "Good", "Excellent"],
    category: "Teamwork"
  }
];

export const learningRoadmaps = {
  'software-engineer': {
    title: 'Software Engineer Path',
    description: 'Complete roadmap to become a software engineer',
    duration: '12-18 months',
    difficulty: 'Intermediate',
    steps: [
      { 
        id: 1,
        title: 'Learn Programming Fundamentals', 
        completed: true, 
        duration: '2-3 months',
        description: 'Master basic programming concepts and syntax',
        resources: ['Codecademy', 'freeCodeCamp', 'Khan Academy']
      },
      { 
        id: 2,
        title: 'Master a Programming Language', 
        completed: true, 
        duration: '3-4 months',
        description: 'Choose and master JavaScript, Python, or Java',
        resources: ['MDN Docs', 'Python.org', 'Oracle Java Docs']
      },
      { 
        id: 3,
        title: 'Learn Data Structures & Algorithms', 
        completed: false, 
        duration: '2-3 months',
        description: 'Understand core CS concepts and problem-solving',
        resources: ['LeetCode', 'Cracking the Coding Interview', 'AlgoExpert']
      },
      { 
        id: 4,
        title: 'Build Projects', 
        completed: false, 
        duration: '3-6 months',
        description: 'Create a portfolio of real-world projects',
        resources: ['GitHub', 'Portfolio websites', 'Open source projects']
      },
      { 
        id: 5,
        title: 'Learn Version Control', 
        completed: false, 
        duration: '1 month',
        description: 'Master Git and GitHub for collaboration',
        resources: ['Git Documentation', 'GitHub Learning Lab', 'Atlassian Git Tutorials']
      },
      { 
        id: 6,
        title: 'Apply for Internships', 
        completed: false, 
        duration: 'Ongoing',
        description: 'Start applying and interviewing for positions',
        resources: ['LinkedIn', 'Indeed', 'AngelList', 'Company websites']
      }
    ]
  },
  'data-scientist': {
    title: 'Data Scientist Path',
    description: 'Comprehensive path to become a data scientist',
    duration: '15-24 months',
    difficulty: 'Advanced',
    steps: [
      { 
        id: 1,
        title: 'Learn Statistics & Mathematics', 
        completed: false, 
        duration: '3-4 months',
        description: 'Master statistical concepts and mathematical foundations',
        resources: ['Khan Academy', 'Coursera', 'MIT OpenCourseWare']
      },
      { 
        id: 2,
        title: 'Master Python/R', 
        completed: false, 
        duration: '2-3 months',
        description: 'Learn programming languages essential for data science',
        resources: ['Python.org', 'R Project', 'DataCamp', 'Kaggle Learn']
      },
      { 
        id: 3,
        title: 'Learn Machine Learning', 
        completed: false, 
        duration: '4-6 months',
        description: 'Understand ML algorithms and their applications',
        resources: ['Andrew Ng Course', 'scikit-learn', 'TensorFlow', 'PyTorch']
      },
      { 
        id: 4,
        title: 'Work with Real Datasets', 
        completed: false, 
        duration: '2-3 months',
        description: 'Practice with real-world data analysis projects',
        resources: ['Kaggle', 'UCI ML Repository', 'Google Dataset Search']
      },
      { 
        id: 5,
        title: 'Build ML Models', 
        completed: false, 
        duration: '3-4 months',
        description: 'Create and deploy machine learning models',
        resources: ['Jupyter Notebooks', 'MLflow', 'Docker', 'Cloud platforms']
      }
    ]
  },
  'product-manager': {
    title: 'Product Manager Path',
    description: 'Path to becoming a successful product manager',
    duration: '12-18 months',
    difficulty: 'Intermediate',
    steps: [
      { 
        id: 1,
        title: 'Learn Product Fundamentals', 
        completed: false, 
        duration: '2-3 months',
        description: 'Understand product management principles and frameworks',
        resources: ['Product School', 'Coursera', 'Books: Inspired, Lean Analytics']
      },
      { 
        id: 2,
        title: 'Master Analytics & Metrics', 
        completed: false, 
        duration: '2-3 months',
        description: 'Learn to measure and analyze product performance',
        resources: ['Google Analytics', 'Mixpanel', 'Amplitude', 'SQL courses']
      },
      { 
        id: 3,
        title: 'Learn User Research', 
        completed: false, 
        duration: '2-3 months',
        description: 'Conduct user interviews and usability testing',
        resources: ['UserTesting', 'Hotjar', 'Nielsen Norman Group']
      },
      { 
        id: 4,
        title: 'Build a Product Portfolio', 
        completed: false, 
        duration: '3-6 months',
        description: 'Create case studies and product proposals',
        resources: ['Figma', 'Miro', 'Product Hunt', 'Personal blog']
      }
    ]
  }
};

export const softSkills = [
  { 
    name: 'Communication', 
    level: 85, 
    description: 'Express ideas clearly and effectively',
    tips: [
      'Practice active listening',
      'Use clear and concise language',
      'Adapt communication style to audience',
      'Provide constructive feedback'
    ]
  },
  { 
    name: 'Leadership', 
    level: 70, 
    description: 'Guide and inspire team members',
    tips: [
      'Lead by example',
      'Delegate effectively',
      'Provide mentorship',
      'Make decisions with confidence'
    ]
  },
  { 
    name: 'Problem Solving', 
    level: 90, 
    description: 'Analyze and solve complex issues',
    tips: [
      'Break down problems systematically',
      'Consider multiple solutions',
      'Think creatively',
      'Learn from failures'
    ]
  },
  { 
    name: 'Time Management', 
    level: 75, 
    description: 'Prioritize and manage tasks efficiently',
    tips: [
      'Use productivity tools',
      'Set realistic deadlines',
      'Avoid multitasking',
      'Take regular breaks'
    ]
  },
  { 
    name: 'Teamwork', 
    level: 80, 
    description: 'Collaborate effectively with others',
    tips: [
      'Be reliable and dependable',
      'Share credit for success',
      'Resolve conflicts constructively',
      'Support team goals'
    ]
  },
  { 
    name: 'Adaptability', 
    level: 65, 
    description: 'Adjust to changing circumstances',
    tips: [
      'Embrace change positively',
      'Stay curious and learn continuously',
      'Be flexible with plans',
      'Maintain a growth mindset'
    ]
  }
];

export const jobPredictions = [
  { 
    job: 'AI Engineer', 
    demand: 'Very High', 
    growth: '+35%', 
    salary: '$120k-$200k',
    skills: ['Machine Learning', 'Python', 'TensorFlow', 'Deep Learning'],
    description: 'Design and implement AI solutions for various industries'
  },
  { 
    job: 'Data Scientist', 
    demand: 'High', 
    growth: '+28%', 
    salary: '$100k-$180k',
    skills: ['Statistics', 'Python/R', 'SQL', 'Machine Learning'],
    description: 'Extract insights from data to drive business decisions'
  },
  { 
    job: 'UX Designer', 
    demand: 'High', 
    growth: '+22%', 
    salary: '$80k-$150k',
    skills: ['User Research', 'Figma', 'Prototyping', 'Design Systems'],
    description: 'Create user-centered digital experiences'
  },
  { 
    job: 'Product Manager', 
    demand: 'Very High', 
    growth: '+30%', 
    salary: '$110k-$190k',
    skills: ['Analytics', 'Strategy', 'Leadership', 'Technical Knowledge'],
    description: 'Lead product development from conception to launch'
  },
  { 
    job: 'DevOps Engineer', 
    demand: 'High', 
    growth: '+25%', 
    salary: '$95k-$170k',
    skills: ['AWS/Azure', 'Docker', 'Kubernetes', 'CI/CD'],
    description: 'Streamline development and deployment processes'
  },
  { 
    job: 'Cybersecurity Analyst', 
    demand: 'Very High', 
    growth: '+32%', 
    salary: '$90k-$160k',
    skills: ['Security Tools', 'Risk Assessment', 'Incident Response', 'Compliance'],
    description: 'Protect organizations from cyber threats'
  }
];

export const aiChatResponses = [
  "That's a great question! Let me provide you with some personalized advice based on your career goals.",
  "I'd recommend focusing on building practical skills first. What specific area interests you most?",
  "Based on current market trends, this is definitely a growing field. Here's what you should know...",
  "Let me help you create a strategic plan for your career development. What's your timeline?",
  "I see you're interested in this career path. Here are the key skills you'll need to develop...",
  "That's a common challenge many professionals face. Here are some proven strategies...",
  "Great question! Let me break this down into actionable steps for you...",
  "I understand your concern. Here's how you can overcome this obstacle and move forward...",
  "Based on your background, I'd suggest focusing on these specific areas...",
  "This is an excellent opportunity for growth! Here's how you can make the most of it..."
];

export const personalBrandMetrics = {
  linkedinScore: 75,
  onlinePresence: {
    linkedin: true,
    portfolio: false,
    github: false,
    blog: false
  },
  contentMetrics: {
    postsThisMonth: 12,
    engagements: 245,
    connections: 850,
    followers: 1200
  }
};

export const interviewQuestions = {
  behavioral: [
    {
      question: "Tell me about a time when you had to work with a difficult team member. How did you handle it?",
      category: "Teamwork",
      difficulty: "Medium",
      tips: [
        "Use the STAR method (Situation, Task, Action, Result)",
        "Focus on your actions and their positive outcomes",
        "Show emotional intelligence and conflict resolution skills"
      ]
    },
    {
      question: "Describe a situation where you had to meet a tight deadline. What was your approach?",
      category: "Time Management",
      difficulty: "Easy",
      tips: [
        "Highlight your prioritization skills",
        "Show how you communicated with stakeholders",
        "Demonstrate problem-solving under pressure"
      ]
    },
    {
      question: "Give me an example of a time when you had to learn something new quickly. How did you approach it?",
      category: "Adaptability",
      difficulty: "Medium",
      tips: [
        "Show your learning methodology",
        "Highlight resourcefulness",
        "Demonstrate how you applied the new knowledge"
      ]
    }
  ],
  technical: [
    {
      question: "Explain the difference between SQL and NoSQL databases. When would you use each?",
      category: "Database Knowledge",
      difficulty: "Medium",
      tips: [
        "Compare structure and scalability",
        "Give specific use cases",
        "Show understanding of trade-offs"
      ]
    },
    {
      question: "How would you optimize a slow-running database query?",
      category: "Performance Optimization",
      difficulty: "Hard",
      tips: [
        "Discuss indexing strategies",
        "Mention query analysis tools",
        "Show systematic approach to optimization"
      ]
    }
  ]
};
