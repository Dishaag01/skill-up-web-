import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  MessageCircle, 
  BarChart3, 
  Map, 
  Brain, 
  Users, 
  TrendingUp, 
  Star, 
  FileText,
  Menu,
  X,
  LogOut,
  User,
  Bell,
  Search
} from 'lucide-react';
import './Dashboard.css';

const Dashboard = ({ userEmail, onLogout }) => {
  const [activeTab, setActiveTab] = useState('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const features = [
    {
      id: 'ai-chat',
      title: '24/7 AI Chat Mentor',
      description: 'Get instant career guidance and mentorship from our AI assistant',
      icon: MessageCircle,
      color: 'from-blue-500 to-purple-600',
      gradient: 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)'
    },
    {
      id: 'dynamic-learning-roadmap',
      title: 'Dynamic Learning Roadmap and Comprehensive Skill Assessment',
      description: 'Personalized learning paths and skill evaluation tailored to your career goals',
      icon: Map,
      color: 'from-orange-500 to-red-600',
      gradient: 'linear-gradient(135deg, #f97316 0%, #dc2626 100%)'
    },
    {
      id: 'soft-skills',
      title: 'Soft Skills Preparation',
      description: 'Develop essential soft skills for career success',
      icon: Brain,
      color: 'from-pink-500 to-rose-600',
      gradient: 'linear-gradient(135deg, #ec4899 0%, #e11d48 100%)'
    },
    {
      id: 'job-prediction',
      title: 'AI Job Prediction',
      description: 'Predict future job opportunities and market trends',
      icon: TrendingUp,
      color: 'from-indigo-500 to-blue-600',
      gradient: 'linear-gradient(135deg, #6366f1 0%, #3b82f6 100%)'
    },
    {
      id: 'personal-brand',
      title: 'Personal Brand Builder',
      description: 'Build and enhance your professional brand',
      icon: Star,
      color: 'from-yellow-500 to-orange-600',
      gradient: 'linear-gradient(135deg, #eab308 0%, #f97316 100%)'
    },
    {
      id: 'resume-builder',
      title: 'Resume Builder',
      description: 'Create and optimize your professional resume',
      icon: FileText,
      color: 'from-purple-500 to-indigo-600',
      gradient: 'linear-gradient(135deg, #8b5cf6 0%, #6366f1 100%)'
    },
    {
      id: 'interview-prep',
      title: 'Interview Preparation',
      description: 'Practice and prepare for your job interviews',
      icon: Users,
      color: 'from-cyan-500 to-blue-600',
      gradient: 'linear-gradient(135deg, #06b6d4 0%, #3b82f6 100%)'
    }
  ];

  const renderFeatureContent = (featureId) => {
    switch (featureId) {
      case 'ai-chat':
        return <AIChatComponent />;
      case 'dynamic-learning-roadmap':
        return <DynamicLearningRoadmapComponent />;
      case 'soft-skills':
        return <SoftSkillsComponent />;
      case 'job-prediction':
        return <JobPredictionComponent />;
      case 'personal-brand':
        return <PersonalBrandComponent />;
      case 'resume-builder':
        return <ResumeBuilderComponent />;
      case 'interview-prep':
        return <InterviewPrepComponent />;
      default:
        return <OverviewComponent />;
    }
  };

  return (
    <div className="dashboard-container">
      {/* Sidebar */}
      <motion.div 
        className={`sidebar ${sidebarOpen ? 'sidebar-open' : ''}`}
        initial={false}
        animate={{ x: sidebarOpen ? 0 : -300 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
      >
        <div className="sidebar-header">
          <div className="logo">
            <Users className="logo-icon" />
            <span>SkillUp</span>
          </div>
          <button 
            onClick={() => setSidebarOpen(false)}
            className="sidebar-close"
          >
            <X />
          </button>
        </div>

        <div className="sidebar-content">
          <div className="user-info">
            <div className="user-avatar">
              <User />
            </div>
            <div className="user-details">
              <h3>{userEmail}</h3>
              <span>Career Explorer</span>
            </div>
          </div>

          <nav className="sidebar-nav">
            <button 
              className={`nav-item ${activeTab === 'overview' ? 'active' : ''}`}
              onClick={() => setActiveTab('overview')}
            >
              <BarChart3 />
              Overview
            </button>
            {features.map((feature) => (
              <button 
                key={feature.id}
                className={`nav-item ${activeTab === feature.id ? 'active' : ''}`}
                onClick={() => setActiveTab(feature.id)}
              >
                <feature.icon />
                {feature.title}
              </button>
            ))}
          </nav>
        </div>

        <div className="sidebar-footer">
          <button onClick={onLogout} className="logout-btn">
            <LogOut />
            Logout
          </button>
        </div>
      </motion.div>

      {/* Main Content */}
      <div className="main-content">
        {/* Header */}
        <header className="dashboard-header">
          <div className="header-left">
            <button 
              onClick={() => setSidebarOpen(true)}
              className="menu-toggle"
            >
              <Menu />
            </button>
            <h1 className="page-title">
              {activeTab === 'overview' ? 'Dashboard Overview' : 
               features.find(f => f.id === activeTab)?.title || 'Career Advisor'}
            </h1>
          </div>
          
          <div className="header-right">
            <div className="search-container">
              <Search className="search-icon" />
              <input type="text" placeholder="Search..." className="search-input" />
            </div>
            <button className="notification-btn">
              <Bell />
              <span className="notification-badge">3</span>
            </button>
          </div>
        </header>

        {/* Content Area */}
        <main className="content-area">
          {activeTab === 'overview' ? (
            <OverviewComponent features={features} />
          ) : (
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="feature-content"
            >
              {renderFeatureContent(activeTab)}
            </motion.div>
          )}
        </main>
      </div>
    </div>
  );
};

// Overview Component
const OverviewComponent = ({ features }) => {
  return (
    <div className="overview-container">
      <div className="welcome-section">
        <h2>Welcome back! 👋</h2>
        <p>Ready to advance your career? Explore our comprehensive tools designed to help you succeed.</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">📊</div>
          <div className="stat-content">
            <h3>Skill Level</h3>
            <p className="stat-value">Advanced</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">🎯</div>
          <div className="stat-content">
            <h3>Goals Completed</h3>
            <p className="stat-value">12/20</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">⭐</div>
          <div className="stat-content">
            <h3>Profile Score</h3>
            <p className="stat-value">8.5/10</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">🚀</div>
          <div className="stat-content">
            <h3>Career Progress</h3>
            <p className="stat-value">75%</p>
          </div>
        </div>
      </div>

      <div className="features-grid">
        {features.map((feature, index) => (
          <motion.div
            key={feature.id}
            className="feature-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.02 }}
          >
            <div className="feature-card-header">
              <div 
                className="feature-icon-wrapper"
                style={{ background: feature.gradient }}
              >
                <feature.icon />
              </div>
              <h3>{feature.title}</h3>
            </div>
            <p className="feature-description">{feature.description}</p>
            <button className="feature-btn">Explore</button>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

// AI Chat Component
const AIChatComponent = () => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hello! I'm your AI career mentor. How can I help you today?",
      sender: 'ai',
      timestamp: new Date()
    }
  ]);
  const [newMessage, setNewMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSendMessage = async () => {
    if (newMessage.trim() && !isLoading) {
      const userMessage = {
        id: messages.length + 1,
        text: newMessage,
        sender: 'user',
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, userMessage]);
      setNewMessage('');
      setIsLoading(true);
      
      try {
        // Call backend API
        const response = await fetch('http://localhost:5000/api/chat', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            message: newMessage,
            conversationHistory: messages.slice(-5) // Last 5 messages for context
          })
        });
        
        const data = await response.json();
        
        if (data.success) {
          const aiResponse = {
            id: messages.length + 2,
            text: data.response,
            sender: 'ai',
            timestamp: new Date()
          };
          setMessages(prev => [...prev, aiResponse]);
        } else {
          throw new Error(data.error || 'Failed to get response');
        }
      } catch (error) {
        console.error('Chat error:', error);
        const errorResponse = {
          id: messages.length + 2,
          text: "I'm sorry, I'm having trouble connecting right now. Please try again in a moment.",
          sender: 'ai',
          timestamp: new Date()
        };
        setMessages(prev => [...prev, errorResponse]);
      } finally {
        setIsLoading(false);
      }
    }
  };

  return (
    <div className="ai-chat-container">
      <div className="chat-header">
        <h3>AI Career Mentor</h3>
        <div className="chat-status">
          <div className="status-indicator"></div>
          <span>Online</span>
        </div>
      </div>
      
      <div className="chat-messages">
        {messages.map((message) => (
          <div key={message.id} className={`message ${message.sender}`}>
            <div className="message-content">
              <p>{message.text}</p>
              <span className="message-time">
                {message.timestamp.toLocaleTimeString()}
              </span>
            </div>
          </div>
        ))}
      </div>
      
      <div className="chat-input">
        <input
          type="text"
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          placeholder="Ask me anything about your career..."
          onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
          disabled={isLoading}
        />
        <button onClick={handleSendMessage} disabled={isLoading || !newMessage.trim()}>
          {isLoading ? 'Sending...' : 'Send'}
        </button>
      </div>
    </div>
  );
};

// Dynamic Learning Roadmap and Comprehensive Skill Assessment Component
const DynamicLearningRoadmapComponent = () => {
  const [activeTab, setActiveTab] = useState('assessment');
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [assessmentComplete, setAssessmentComplete] = useState(false);
  const [selectedGoal, setSelectedGoal] = useState('software-engineer');

  const questions = [
    {
      id: 1,
      question: "How would you rate your communication skills?",
      options: ["Beginner", "Intermediate", "Advanced", "Expert"]
    },
    {
      id: 2,
      question: "What's your experience with project management?",
      options: ["None", "Basic", "Intermediate", "Advanced"]
    },
    {
      id: 3,
      question: "How comfortable are you with leadership roles?",
      options: ["Not comfortable", "Somewhat", "Comfortable", "Very comfortable"]
    },
    {
      id: 4,
      question: "What's your technical skill level?",
      options: ["Beginner", "Intermediate", "Advanced", "Expert"]
    },
    {
      id: 5,
      question: "How would you rate your problem-solving abilities?",
      options: ["Beginner", "Intermediate", "Advanced", "Expert"]
    }
  ];

  const roadmaps = {
    'software-engineer': {
      title: 'Software Engineer Path',
      steps: [
        { title: 'Learn Programming Fundamentals', completed: true, duration: '2-3 months' },
        { title: 'Master a Programming Language', completed: true, duration: '3-4 months' },
        { title: 'Learn Data Structures & Algorithms', completed: false, duration: '2-3 months' },
        { title: 'Build Projects', completed: false, duration: '3-6 months' },
        { title: 'Learn Version Control', completed: false, duration: '1 month' },
        { title: 'Apply for Internships', completed: false, duration: 'Ongoing' }
      ]
    },
    'data-scientist': {
      title: 'Data Scientist Path',
      steps: [
        { title: 'Learn Statistics & Mathematics', completed: false, duration: '3-4 months' },
        { title: 'Master Python/R', completed: false, duration: '2-3 months' },
        { title: 'Learn Machine Learning', completed: false, duration: '4-6 months' },
        { title: 'Work with Real Datasets', completed: false, duration: '2-3 months' },
        { title: 'Build ML Models', completed: false, duration: '3-4 months' }
      ]
    },
    'product-manager': {
      title: 'Product Manager Path',
      steps: [
        { title: 'Learn Product Management Fundamentals', completed: false, duration: '2-3 months' },
        { title: 'Master User Research', completed: false, duration: '2-3 months' },
        { title: 'Learn Data Analysis', completed: false, duration: '2-3 months' },
        { title: 'Build Product Strategy Skills', completed: false, duration: '3-4 months' },
        { title: 'Practice Stakeholder Management', completed: false, duration: '2-3 months' }
      ]
    },
    'marketing-manager': {
      title: 'Marketing Manager Path',
      steps: [
        { title: 'Learn Digital Marketing Fundamentals', completed: false, duration: '2-3 months' },
        { title: 'Master Analytics Tools', completed: false, duration: '2-3 months' },
        { title: 'Learn Content Strategy', completed: false, duration: '2-3 months' },
        { title: 'Build Campaign Management Skills', completed: false, duration: '3-4 months' },
        { title: 'Practice Brand Management', completed: false, duration: '2-3 months' }
      ]
    }
  };

  const handleAnswer = (questionId, answer) => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
    } else {
      setAssessmentComplete(true);
    }
  };

  const resetAssessment = () => {
    setCurrentQuestion(0);
    setAssessmentComplete(false);
  };

  return (
    <div className="dynamic-learning-container">
      <div className="feature-tabs">
        <button 
          className={`tab-btn ${activeTab === 'assessment' ? 'active' : ''}`}
          onClick={() => setActiveTab('assessment')}
        >
          <BarChart3 />
          Skill Assessment
        </button>
        <button 
          className={`tab-btn ${activeTab === 'roadmap' ? 'active' : ''}`}
          onClick={() => setActiveTab('roadmap')}
        >
          <Map />
          Learning Roadmap
        </button>
      </div>

      {activeTab === 'assessment' ? (
        <div className="assessment-section">
          {!assessmentComplete ? (
            <div className="skill-assessment-container">
              <div className="assessment-progress">
                <div className="progress-bar">
                  <div 
                    className="progress-fill"
                    style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
                  ></div>
                </div>
                <span>Question {currentQuestion + 1} of {questions.length}</span>
              </div>
              
              <div className="question-container">
                <h3>{questions[currentQuestion].question}</h3>
                <div className="options-grid">
                  {questions[currentQuestion].options.map((option, index) => (
                    <button
                      key={index}
                      className="option-btn"
                      onClick={() => handleAnswer(questions[currentQuestion].id, option)}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="assessment-results">
              <h3>Assessment Complete! 🎉</h3>
              <p>Based on your responses, here's your skill profile and recommended learning path:</p>
              <div className="results-summary">
                <div className="result-card">
                  <h4>Communication Skills</h4>
                  <div className="skill-bar">
                    <div className="skill-progress" style={{ width: '85%' }}></div>
                  </div>
                  <span>Advanced</span>
                </div>
                <div className="result-card">
                  <h4>Technical Skills</h4>
                  <div className="skill-bar">
                    <div className="skill-progress" style={{ width: '70%' }}></div>
                  </div>
                  <span>Intermediate</span>
                </div>
                <div className="result-card">
                  <h4>Leadership</h4>
                  <div className="skill-bar">
                    <div className="skill-progress" style={{ width: '60%' }}></div>
                  </div>
                  <span>Intermediate</span>
                </div>
                <div className="result-card">
                  <h4>Problem Solving</h4>
                  <div className="skill-bar">
                    <div className="skill-progress" style={{ width: '80%' }}></div>
                  </div>
                  <span>Advanced</span>
                </div>
              </div>
              <div className="assessment-actions">
                <button className="retake-btn" onClick={resetAssessment}>Retake Assessment</button>
                <button className="view-roadmap-btn" onClick={() => setActiveTab('roadmap')}>
                  View Learning Roadmap
                </button>
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="roadmap-section">
          <div className="roadmap-header">
            <h3>Your Personalized Learning Roadmap</h3>
            <p>Based on your skill assessment, here's your recommended learning path:</p>
            <select 
              value={selectedGoal} 
              onChange={(e) => setSelectedGoal(e.target.value)}
              className="goal-selector"
            >
              <option value="software-engineer">Software Engineer</option>
              <option value="data-scientist">Data Scientist</option>
              <option value="product-manager">Product Manager</option>
              <option value="marketing-manager">Marketing Manager</option>
            </select>
          </div>
          
          <div className="roadmap-steps">
            {roadmaps[selectedGoal].steps.map((step, index) => (
              <div key={index} className={`roadmap-step ${step.completed ? 'completed' : ''}`}>
                <div className="step-indicator">
                  {step.completed ? '✓' : index + 1}
                </div>
                <div className="step-content">
                  <h4>{step.title}</h4>
                  <p>Duration: {step.duration}</p>
                  <div className="step-resources">
                    <span>📚 Resources: Online courses, tutorials, practice projects</span>
                  </div>
                </div>
                <div className="step-status">
                  {step.completed ? 'Completed' : 'Pending'}
                </div>
              </div>
            ))}
          </div>
          
          <div className="roadmap-actions">
            <button className="start-learning-btn">Start Learning Path</button>
            <button className="customize-btn">Customize Roadmap</button>
          </div>
        </div>
      )}
    </div>
  );
};

// Soft Skills Component
const SoftSkillsComponent = () => {
  const softSkills = [
    { name: 'Communication', level: 85, description: 'Express ideas clearly and effectively' },
    { name: 'Leadership', level: 70, description: 'Guide and inspire team members' },
    { name: 'Problem Solving', level: 90, description: 'Analyze and solve complex issues' },
    { name: 'Time Management', level: 75, description: 'Prioritize and manage tasks efficiently' },
    { name: 'Teamwork', level: 80, description: 'Collaborate effectively with others' },
    { name: 'Adaptability', level: 65, description: 'Adjust to changing circumstances' }
  ];

  return (
    <div className="soft-skills-container">
      <div className="skills-header">
        <h3>Soft Skills Assessment</h3>
        <p>Develop essential interpersonal and professional skills</p>
      </div>
      
      <div className="skills-grid">
        {softSkills.map((skill, index) => (
          <div key={index} className="skill-card">
            <div className="skill-header">
              <h4>{skill.name}</h4>
              <span className="skill-level">{skill.level}%</span>
            </div>
            <div className="skill-bar">
              <div 
                className="skill-progress"
                style={{ width: `${skill.level}%` }}
              ></div>
            </div>
            <p className="skill-description">{skill.description}</p>
            <button className="improve-btn">Improve</button>
          </div>
        ))}
      </div>
    </div>
  );
};

// Job Prediction Component
const JobPredictionComponent = () => {
  const predictions = [
    { job: 'AI Engineer', demand: 'Very High', growth: '+35%', salary: '$120k-$200k' },
    { job: 'Data Scientist', demand: 'High', growth: '+28%', salary: '$100k-$180k' },
    { job: 'UX Designer', demand: 'High', growth: '+22%', salary: '$80k-$150k' },
    { job: 'Product Manager', demand: 'Very High', growth: '+30%', salary: '$110k-$190k' },
    { job: 'DevOps Engineer', demand: 'High', growth: '+25%', salary: '$95k-$170k' }
  ];

  return (
    <div className="job-prediction-container">
      <div className="prediction-header">
        <h3>Future Job Market Predictions</h3>
        <p>Based on AI analysis of market trends and your profile</p>
      </div>
      
      <div className="predictions-grid">
        {predictions.map((prediction, index) => (
          <div key={index} className="prediction-card">
            <div className="prediction-header-card">
              <h4>{prediction.job}</h4>
              <span className={`demand-badge ${prediction.demand.toLowerCase().replace(' ', '-')}`}>
                {prediction.demand}
              </span>
            </div>
            <div className="prediction-stats">
              <div className="stat">
                <span className="stat-label">Growth</span>
                <span className="stat-value growth">{prediction.growth}</span>
              </div>
              <div className="stat">
                <span className="stat-label">Salary Range</span>
                <span className="stat-value salary">{prediction.salary}</span>
              </div>
            </div>
            <button className="explore-job-btn">Explore This Role</button>
          </div>
        ))}
      </div>
    </div>
  );
};

// Personal Brand Component
const PersonalBrandComponent = () => {
  return (
    <div className="personal-brand-container">
      <div className="brand-header">
        <h3>Personal Brand Builder</h3>
        <p>Build and enhance your professional brand</p>
      </div>
      
      <div className="brand-sections">
        <div className="brand-section">
          <h4>LinkedIn Profile</h4>
          <div className="profile-score">
            <div className="score-circle">
              <span>75%</span>
            </div>
            <p>Your profile strength</p>
          </div>
          <button className="improve-btn">Optimize Profile</button>
        </div>
        
        <div className="brand-section">
          <h4>Online Presence</h4>
          <div className="presence-indicators">
            <div className="indicator">
              <span className="indicator-dot active"></span>
              <span>LinkedIn</span>
            </div>
            <div className="indicator">
              <span className="indicator-dot"></span>
              <span>Portfolio Website</span>
            </div>
            <div className="indicator">
              <span className="indicator-dot"></span>
              <span>GitHub</span>
            </div>
          </div>
          <button className="improve-btn">Build Presence</button>
        </div>
        
        <div className="brand-section">
          <h4>Content Strategy</h4>
          <div className="content-metrics">
            <div className="metric">
              <span className="metric-value">12</span>
              <span className="metric-label">Posts This Month</span>
            </div>
            <div className="metric">
              <span className="metric-value">245</span>
              <span className="metric-label">Engagements</span>
            </div>
          </div>
          <button className="improve-btn">Create Content</button>
        </div>
      </div>
    </div>
  );
};

// Resume Builder Component
const ResumeBuilderComponent = () => {
  const [resumeData, setResumeData] = useState({
    personalInfo: {
      name: '',
      email: '',
      phone: '',
      location: '',
      linkedin: ''
    },
    summary: '',
    experience: [],
    education: [],
    skills: []
  });

  const addExperience = () => {
    setResumeData(prev => ({
      ...prev,
      experience: [...prev.experience, {
        title: '',
        company: '',
        duration: '',
        description: ''
      }]
    }));
  };

  const addEducation = () => {
    setResumeData(prev => ({
      ...prev,
      education: [...prev.education, {
        degree: '',
        institution: '',
        year: '',
        gpa: ''
      }]
    }));
  };

  return (
    <div className="resume-builder-container">
      <div className="resume-header">
        <h3>Resume Builder & Optimizer</h3>
        <p>Create a professional resume that stands out to employers</p>
      </div>
      
      <div className="resume-sections">
        <div className="resume-section">
          <h4>Personal Information</h4>
          <div className="form-grid">
            <input 
              type="text" 
              placeholder="Full Name" 
              value={resumeData.personalInfo.name}
              onChange={(e) => setResumeData(prev => ({
                ...prev,
                personalInfo: { ...prev.personalInfo, name: e.target.value }
              }))}
            />
            <input 
              type="email" 
              placeholder="Email Address" 
              value={resumeData.personalInfo.email}
              onChange={(e) => setResumeData(prev => ({
                ...prev,
                personalInfo: { ...prev.personalInfo, email: e.target.value }
              }))}
            />
            <input 
              type="tel" 
              placeholder="Phone Number" 
              value={resumeData.personalInfo.phone}
              onChange={(e) => setResumeData(prev => ({
                ...prev,
                personalInfo: { ...prev.personalInfo, phone: e.target.value }
              }))}
            />
            <input 
              type="text" 
              placeholder="Location" 
              value={resumeData.personalInfo.location}
              onChange={(e) => setResumeData(prev => ({
                ...prev,
                personalInfo: { ...prev.personalInfo, location: e.target.value }
              }))}
            />
            <input 
              type="url" 
              placeholder="LinkedIn Profile" 
              value={resumeData.personalInfo.linkedin}
              onChange={(e) => setResumeData(prev => ({
                ...prev,
                personalInfo: { ...prev.personalInfo, linkedin: e.target.value }
              }))}
            />
          </div>
        </div>
        
        <div className="resume-section">
          <h4>Professional Summary</h4>
          <textarea 
            placeholder="Write a compelling professional summary that highlights your key strengths and career objectives..."
            value={resumeData.summary}
            onChange={(e) => setResumeData(prev => ({ ...prev, summary: e.target.value }))}
            rows={4}
          ></textarea>
        </div>
        
        <div className="resume-section">
          <div className="section-header">
            <h4>Work Experience</h4>
            <button className="add-btn" onClick={addExperience}>+ Add Experience</button>
          </div>
          {resumeData.experience.map((exp, index) => (
            <div key={index} className="experience-item">
              <input 
                type="text" 
                placeholder="Job Title" 
                value={exp.title}
                onChange={(e) => {
                  const newExp = [...resumeData.experience];
                  newExp[index].title = e.target.value;
                  setResumeData(prev => ({ ...prev, experience: newExp }));
                }}
              />
              <input 
                type="text" 
                placeholder="Company Name" 
                value={exp.company}
                onChange={(e) => {
                  const newExp = [...resumeData.experience];
                  newExp[index].company = e.target.value;
                  setResumeData(prev => ({ ...prev, experience: newExp }));
                }}
              />
              <input 
                type="text" 
                placeholder="Duration (e.g., Jan 2020 - Present)" 
                value={exp.duration}
                onChange={(e) => {
                  const newExp = [...resumeData.experience];
                  newExp[index].duration = e.target.value;
                  setResumeData(prev => ({ ...prev, experience: newExp }));
                }}
              />
              <textarea 
                placeholder="Describe your key achievements and responsibilities..."
                value={exp.description}
                onChange={(e) => {
                  const newExp = [...resumeData.experience];
                  newExp[index].description = e.target.value;
                  setResumeData(prev => ({ ...prev, experience: newExp }));
                }}
                rows={3}
              ></textarea>
            </div>
          ))}
        </div>

        <div className="resume-section">
          <div className="section-header">
            <h4>Education</h4>
            <button className="add-btn" onClick={addEducation}>+ Add Education</button>
          </div>
          {resumeData.education.map((edu, index) => (
            <div key={index} className="education-item">
              <input 
                type="text" 
                placeholder="Degree (e.g., Bachelor of Science in Computer Science)" 
                value={edu.degree}
                onChange={(e) => {
                  const newEdu = [...resumeData.education];
                  newEdu[index].degree = e.target.value;
                  setResumeData(prev => ({ ...prev, education: newEdu }));
                }}
              />
              <input 
                type="text" 
                placeholder="Institution Name" 
                value={edu.institution}
                onChange={(e) => {
                  const newEdu = [...resumeData.education];
                  newEdu[index].institution = e.target.value;
                  setResumeData(prev => ({ ...prev, education: newEdu }));
                }}
              />
              <input 
                type="text" 
                placeholder="Graduation Year" 
                value={edu.year}
                onChange={(e) => {
                  const newEdu = [...resumeData.education];
                  newEdu[index].year = e.target.value;
                  setResumeData(prev => ({ ...prev, education: newEdu }));
                }}
              />
            </div>
          ))}
        </div>
      </div>
      
      <div className="resume-actions">
        <button className="preview-btn">Preview Resume</button>
        <button className="optimize-btn">AI Optimize</button>
        <button className="download-btn">Download PDF</button>
      </div>
    </div>
  );
};

// Interview Preparation Component
const InterviewPrepComponent = () => {
  const [activeCategory, setActiveCategory] = useState('behavioral');
  const [currentQuestion, setCurrentQuestion] = useState(0);

  const questionCategories = {
    behavioral: {
      title: 'Behavioral Questions',
      questions: [
        "Tell me about a time when you had to work under pressure.",
        "Describe a situation where you had to solve a difficult problem.",
        "Give me an example of when you showed leadership skills.",
        "Tell me about a time you failed and how you handled it.",
        "Describe a situation where you had to work with a difficult team member."
      ]
    },
    technical: {
      title: 'Technical Questions',
      questions: [
        "Explain a complex technical concept in simple terms.",
        "How would you approach debugging a performance issue?",
        "Describe your experience with version control systems.",
        "What's your process for code review?",
        "How do you stay updated with new technologies?"
      ]
    },
    situational: {
      title: 'Situational Questions',
      questions: [
        "How would you handle a project with an unrealistic deadline?",
        "What would you do if you disagreed with your manager's decision?",
        "How do you prioritize multiple competing tasks?",
        "Describe how you would onboard a new team member.",
        "What would you do if a client was unhappy with your work?"
      ]
    }
  };

  const nextQuestion = () => {
    if (currentQuestion < questionCategories[activeCategory].questions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
    } else {
      setCurrentQuestion(0);
    }
  };

  const prevQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(prev => prev - 1);
    }
  };

  return (
    <div className="interview-prep-container">
      <div className="interview-header">
        <h3>Interview Preparation</h3>
        <p>Practice common interview questions and improve your interview skills</p>
      </div>
      
      <div className="interview-categories">
        <div className="category-tabs">
          {Object.keys(questionCategories).map((category) => (
            <button
              key={category}
              className={`category-tab ${activeCategory === category ? 'active' : ''}`}
              onClick={() => {
                setActiveCategory(category);
                setCurrentQuestion(0);
              }}
            >
              {questionCategories[category].title}
            </button>
          ))}
        </div>
        
        <div className="question-practice">
          <div className="question-header">
            <h4>{questionCategories[activeCategory].title}</h4>
            <span className="question-counter">
              Question {currentQuestion + 1} of {questionCategories[activeCategory].questions.length}
            </span>
          </div>
          
          <div className="question-card">
            <h5>{questionCategories[activeCategory].questions[currentQuestion]}</h5>
            <div className="question-actions">
              <button className="nav-btn" onClick={prevQuestion} disabled={currentQuestion === 0}>
                Previous
              </button>
              <button className="practice-btn">Start Practice</button>
              <button className="nav-btn" onClick={nextQuestion}>
                Next
              </button>
            </div>
          </div>
        </div>
        
        <div className="interview-tools">
          <div className="tool-card">
            <h4>Mock Interview</h4>
            <p>Practice with AI-powered mock interviews</p>
            <button className="tool-btn">Schedule Mock Interview</button>
          </div>
          
          <div className="tool-card">
            <h4>Video Practice</h4>
            <p>Record yourself answering questions</p>
            <button className="tool-btn">Start Recording</button>
          </div>
          
          <div className="tool-card">
            <h4>Interview Tips</h4>
            <p>Get personalized tips for your interview</p>
            <button className="tool-btn">View Tips</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
