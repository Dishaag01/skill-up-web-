const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const axios = require('axios');
const { v4: uuidv4 } = require('uuid');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Mock data for different features
const mockData = {
  skills: [
    { name: 'Communication', level: 85, category: 'soft' },
    { name: 'Leadership', level: 70, category: 'soft' },
    { name: 'JavaScript', level: 80, category: 'technical' },
    { name: 'React', level: 75, category: 'technical' },
    { name: 'Project Management', level: 65, category: 'soft' },
    { name: 'Python', level: 60, category: 'technical' }
  ],
  
  learningRoadmaps: {
    'software-engineer': {
      title: 'Software Engineer Path',
      steps: [
        { id: 1, title: 'Learn Programming Fundamentals', completed: true, duration: '2-3 months', resources: ['Codecademy', 'freeCodeCamp'] },
        { id: 2, title: 'Master a Programming Language', completed: true, duration: '3-4 months', resources: ['JavaScript.info', 'MDN Docs'] },
        { id: 3, title: 'Learn Data Structures & Algorithms', completed: false, duration: '2-3 months', resources: ['LeetCode', 'Cracking the Coding Interview'] },
        { id: 4, title: 'Build Projects', completed: false, duration: '3-6 months', resources: ['GitHub', 'Portfolio Projects'] },
        { id: 5, title: 'Learn Version Control', completed: false, duration: '1 month', resources: ['Git Tutorial', 'GitHub Docs'] },
        { id: 6, title: 'Apply for Internships', completed: false, duration: 'Ongoing', resources: ['LinkedIn', 'Indeed', 'Company Websites'] }
      ]
    },
    'data-scientist': {
      title: 'Data Scientist Path',
      steps: [
        { id: 1, title: 'Learn Statistics & Mathematics', completed: false, duration: '3-4 months', resources: ['Khan Academy', 'Coursera'] },
        { id: 2, title: 'Master Python/R', completed: false, duration: '2-3 months', resources: ['Python.org', 'R for Data Science'] },
        { id: 3, title: 'Learn Machine Learning', completed: false, duration: '4-6 months', resources: ['scikit-learn', 'TensorFlow'] },
        { id: 4, title: 'Work with Real Datasets', completed: false, duration: '2-3 months', resources: ['Kaggle', 'UCI ML Repository'] },
        { id: 5, title: 'Build ML Models', completed: false, duration: '3-4 months', resources: ['Jupyter Notebooks', 'Google Colab'] }
      ]
    }
  },

  jobPredictions: [
    { job: 'AI Engineer', demand: 'Very High', growth: '+35%', salary: '$120k-$200k', skills: ['Python', 'Machine Learning', 'TensorFlow'] },
    { job: 'Data Scientist', demand: 'High', growth: '+28%', salary: '$100k-$180k', skills: ['Python', 'R', 'Statistics'] },
    { job: 'UX Designer', demand: 'High', growth: '+22%', salary: '$80k-$150k', skills: ['Figma', 'User Research', 'Prototyping'] },
    { job: 'Product Manager', demand: 'Very High', growth: '+30%', salary: '$110k-$190k', skills: ['Strategy', 'Analytics', 'Leadership'] },
    { job: 'DevOps Engineer', demand: 'High', growth: '+25%', salary: '$95k-$170k', skills: ['AWS', 'Docker', 'Kubernetes'] }
  ],

  interviewQuestions: {
    behavioral: [
      "Tell me about a time when you had to work under pressure.",
      "Describe a situation where you had to solve a difficult problem.",
      "Give me an example of when you showed leadership skills.",
      "Tell me about a time you failed and how you handled it.",
      "Describe a situation where you had to work with a difficult team member."
    ],
    technical: [
      "Explain a complex technical concept in simple terms.",
      "How would you approach debugging a performance issue?",
      "Describe your experience with version control systems.",
      "What's your process for code review?",
      "How do you stay updated with new technologies?"
    ],
    situational: [
      "How would you handle a project with an unrealistic deadline?",
      "What would you do if you disagreed with your manager's decision?",
      "How do you prioritize multiple competing tasks?",
      "Describe how you would onboard a new team member.",
      "What would you do if a client was unhappy with your work?"
    ]
  }
};

// AI Chat API
app.post('/api/chat', async (req, res) => {
  try {
    const { message, conversationHistory = [] } = req.body;
    
    // Simulate AI response based on message content
    const responses = {
      greeting: [
        "Hello! I'm your AI career mentor. How can I help you advance your career today?",
        "Hi there! I'm here to guide you on your professional journey. What would you like to know?",
        "Welcome! I'm your personal career advisor. What career goals are you working towards?"
      ],
      career: [
        "Based on your profile, I'd recommend focusing on developing both technical and soft skills. What specific area interests you most?",
        "Career growth requires a strategic approach. Let's discuss your current skills and where you'd like to be in 5 years.",
        "I can help you create a personalized career development plan. What's your current role and what's your dream job?"
      ],
      skills: [
        "Skill development is crucial for career advancement. Which skills would you like to improve or learn?",
        "I can help you identify skill gaps and create a learning roadmap. What field are you interested in?",
        "Continuous learning is key to staying competitive. What new skills are you considering?"
      ],
      interview: [
        "Interview preparation is essential for landing your dream job. Would you like to practice specific types of questions?",
        "I can help you prepare for interviews with practice questions and tips. What type of role are you interviewing for?",
        "Confidence in interviews comes from preparation. Let's work on your interview skills together."
      ],
      default: [
        "That's an interesting question! Let me help you think through this career challenge.",
        "I understand your concern. Let's explore some strategies to address this situation.",
        "Great question! This is a common challenge many professionals face. Here's what I recommend..."
      ]
    };

    let response = responses.default[Math.floor(Math.random() * responses.default.length)];
    
    // Simple keyword matching for better responses
    const messageLower = message.toLowerCase();
    if (messageLower.includes('hello') || messageLower.includes('hi') || messageLower.includes('hey')) {
      response = responses.greeting[Math.floor(Math.random() * responses.greeting.length)];
    } else if (messageLower.includes('career') || messageLower.includes('job') || messageLower.includes('work')) {
      response = responses.career[Math.floor(Math.random() * responses.career.length)];
    } else if (messageLower.includes('skill') || messageLower.includes('learn') || messageLower.includes('develop')) {
      response = responses.skills[Math.floor(Math.random() * responses.skills.length)];
    } else if (messageLower.includes('interview') || messageLower.includes('interviewing')) {
      response = responses.interview[Math.floor(Math.random() * responses.interview.length)];
    }

    // Add some context based on conversation history
    if (conversationHistory.length > 0) {
      response += " Based on our previous conversation, I think this approach would work well for you.";
    }

    res.json({
      success: true,
      response: response,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to process chat message',
      message: error.message
    });
  }
});

// Skill Assessment API
app.post('/api/skill-assessment', (req, res) => {
  try {
    const { answers } = req.body;
    
    // Calculate skill levels based on answers
    const skillLevels = {
      communication: Math.floor(Math.random() * 30) + 70, // 70-100
      technical: Math.floor(Math.random() * 40) + 50,     // 50-90
      leadership: Math.floor(Math.random() * 35) + 55,    // 55-90
      problemSolving: Math.floor(Math.random() * 25) + 75 // 75-100
    };

    res.json({
      success: true,
      results: {
        skillLevels,
        recommendations: [
          "Focus on building more technical projects to showcase your skills",
          "Consider taking leadership courses to improve your management abilities",
          "Practice coding challenges to strengthen your problem-solving skills"
        ],
        nextSteps: [
          "Complete the recommended learning roadmap",
          "Build a portfolio project",
          "Network with professionals in your field"
        ]
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to process skill assessment',
      message: error.message
    });
  }
});

// Learning Roadmap API
app.get('/api/learning-roadmap/:careerPath', (req, res) => {
  try {
    const { careerPath } = req.params;
    const roadmap = mockData.learningRoadmaps[careerPath];
    
    if (!roadmap) {
      return res.status(404).json({
        success: false,
        error: 'Career path not found'
      });
    }

    res.json({
      success: true,
      roadmap
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch learning roadmap',
      message: error.message
    });
  }
});

// Job Predictions API
app.get('/api/job-predictions', (req, res) => {
  try {
    res.json({
      success: true,
      predictions: mockData.jobPredictions
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch job predictions',
      message: error.message
    });
  }
});

// Interview Questions API
app.get('/api/interview-questions/:category', (req, res) => {
  try {
    const { category } = req.params;
    const questions = mockData.interviewQuestions[category];
    
    if (!questions) {
      return res.status(404).json({
        success: false,
        error: 'Question category not found'
      });
    }

    res.json({
      success: true,
      questions
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch interview questions',
      message: error.message
    });
  }
});

// Resume Builder API
app.post('/api/resume/save', (req, res) => {
  try {
    const resumeData = req.body;
    const resumeId = uuidv4();
    
    // In a real app, you'd save this to a database
    console.log('Resume saved:', resumeId);
    
    res.json({
      success: true,
      resumeId,
      message: 'Resume saved successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to save resume',
      message: error.message
    });
  }
});

app.get('/api/resume/:id', (req, res) => {
  try {
    const { id } = req.params;
    
    // In a real app, you'd fetch from database
    res.json({
      success: true,
      resume: {
        id,
        personalInfo: {
          name: 'John Doe',
          email: 'john@example.com',
          phone: '+1-234-567-8900'
        },
        summary: 'Experienced software developer with 5+ years of experience...',
        experience: [],
        education: []
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch resume',
      message: error.message
    });
  }
});

// Personal Brand API
app.get('/api/personal-brand/score', (req, res) => {
  try {
    res.json({
      success: true,
      score: {
        linkedin: 75,
        portfolio: 60,
        github: 80,
        overall: 72
      },
      recommendations: [
        'Update your LinkedIn headline to be more specific',
        'Add more projects to your portfolio',
        'Keep your GitHub profile active with recent commits'
      ]
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch personal brand score',
      message: error.message
    });
  }
});

// Soft Skills API
app.get('/api/soft-skills', (req, res) => {
  try {
    res.json({
      success: true,
      skills: mockData.skills.filter(skill => skill.category === 'soft')
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch soft skills',
      message: error.message
    });
  }
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: 'SkillUp API is running',
    timestamp: new Date().toISOString()
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 SkillUp Backend API running on port ${PORT}`);
  console.log(`📡 Health check: http://localhost:${PORT}/api/health`);
});

module.exports = app;
