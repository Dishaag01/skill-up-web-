import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  MessageCircle, 
  BarChart3, 
  Map, 
  Brain, 
  Users, 
  TrendingUp, 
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
      id: 'resume-builder',
      title: 'Resume Optimizer',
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

// Soft Skills Preparation Component with AI Communication Training
const SoftSkillsComponent = () => {
  const [activeTab, setActiveTab] = useState('communication');
  const [communicationScenario, setCommunicationScenario] = useState('');
  const [userResponse, setUserResponse] = useState('');
  const [aiFeedback, setAiFeedback] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [currentScenario, setCurrentScenario] = useState(null);

  const communicationScenarios = [
    {
      id: 1,
      title: "Difficult Conversation with Manager",
      description: "Your manager has been assigning you unrealistic deadlines. How would you address this professionally?",
      context: "You're a software developer who has been consistently receiving projects with tight deadlines that affect code quality."
    },
    {
      id: 2,
      title: "Team Conflict Resolution",
      description: "Two team members are having a disagreement about project direction. How would you mediate this situation?",
      context: "You're a project manager and two senior developers have conflicting opinions on the technical approach."
    },
    {
      id: 3,
      title: "Client Presentation",
      description: "You need to present a technical solution to a non-technical client. How would you explain complex concepts clearly?",
      context: "You're presenting a new software architecture to business stakeholders who don't have technical backgrounds."
    },
    {
      id: 4,
      title: "Giving Constructive Feedback",
      description: "A junior team member's code quality is below standards. How would you provide helpful feedback?",
      context: "You're a senior developer reviewing code from a junior colleague who seems to be struggling."
    },
    {
      id: 5,
      title: "Negotiating Salary",
      description: "You want to discuss a salary increase with your manager. How would you approach this conversation?",
      context: "You've been with the company for 2 years and have consistently exceeded expectations."
    }
  ];

  const analyzeCommunication = async () => {
    if (!userResponse.trim()) {
      alert('Please provide your response before getting AI feedback');
      return;
    }

    setIsAnalyzing(true);
    try {
      const response = await fetch('http://localhost:5000/api/communication/analyze', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          scenario: currentScenario,
          userResponse: userResponse
        })
      });

      const data = await response.json();
      if (data.success) {
        setAiFeedback(data.feedback);
      } else {
        throw new Error(data.error || 'Failed to analyze communication');
      }
    } catch (error) {
      console.error('Communication analysis error:', error);
      alert('Failed to analyze your response. Please try again.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const startScenario = (scenario) => {
    setCurrentScenario(scenario);
    setUserResponse('');
    setAiFeedback(null);
  };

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
        <h3>Soft Skills Preparation</h3>
        <p>Develop essential interpersonal and professional skills with AI-powered training</p>
      </div>
      
      <div className="skills-tabs">
        <button 
          className={`tab-btn ${activeTab === 'assessment' ? 'active' : ''}`}
          onClick={() => setActiveTab('assessment')}
        >
          Skills Assessment
        </button>
        <button 
          className={`tab-btn ${activeTab === 'communication' ? 'active' : ''}`}
          onClick={() => setActiveTab('communication')}
        >
          Communication Training
        </button>
      </div>

      {activeTab === 'assessment' && (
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
      )}

      {activeTab === 'communication' && (
        <div className="communication-training">
          <div className="training-header">
            <h4>AI-Powered Communication Training</h4>
            <p>Practice real-world communication scenarios and get instant AI feedback</p>
          </div>

          <div className="scenarios-section">
            <h5>Choose a Communication Scenario:</h5>
            <div className="scenarios-grid">
              {communicationScenarios.map((scenario) => (
                <div key={scenario.id} className="scenario-card">
                  <h6>{scenario.title}</h6>
                  <p>{scenario.description}</p>
                  <button 
                    className="start-scenario-btn"
                    onClick={() => startScenario(scenario)}
                  >
                    Start Practice
                  </button>
                </div>
              ))}
            </div>
          </div>

          {currentScenario && (
            <div className="scenario-practice">
              <div className="scenario-details">
                <h5>{currentScenario.title}</h5>
                <div className="scenario-context">
                  <strong>Context:</strong> {currentScenario.context}
                </div>
                <div className="scenario-question">
                  <strong>Your Task:</strong> {currentScenario.description}
                </div>
              </div>

              <div className="response-section">
                <label htmlFor="userResponse">Your Response:</label>
                <textarea
                  id="userResponse"
                  placeholder="Type your response here..."
                  value={userResponse}
                  onChange={(e) => setUserResponse(e.target.value)}
                  rows={6}
                />
                <button 
                  className="analyze-btn"
                  onClick={analyzeCommunication}
                  disabled={isAnalyzing}
                >
                  {isAnalyzing ? 'Analyzing...' : 'Get AI Feedback'}
                </button>
              </div>

              {aiFeedback && (
                <div className="ai-feedback">
                  <h5>AI Feedback & Suggestions:</h5>
                  <div className="feedback-content">
                    <div className="feedback-section">
                      <strong>Strengths:</strong>
                      <ul>
                        {aiFeedback.strengths?.map((strength, index) => (
                          <li key={index}>{strength}</li>
                        )) || ['Good structure', 'Professional tone', 'Clear objectives']}
                      </ul>
                    </div>
                    <div className="feedback-section">
                      <strong>Areas for Improvement:</strong>
                      <ul>
                        {aiFeedback.improvements?.map((improvement, index) => (
                          <li key={index}>{improvement}</li>
                        )) || ['Add more specific examples', 'Include quantifiable results', 'Consider alternative approaches']}
                      </ul>
                    </div>
                    <div className="feedback-section">
                      <strong>Communication Score:</strong>
                      <span className="score">{aiFeedback.score || 85}/100</span>
                    </div>
                    <div className="feedback-section">
                      <strong>Suggested Improvements:</strong>
                      <p>{aiFeedback.suggestions || 'Consider being more specific with examples and including measurable outcomes in your response.'}</p>
                    </div>
                  </div>
                  <button 
                    className="try-again-btn"
                    onClick={() => {
                      setUserResponse('');
                      setAiFeedback(null);
                    }}
                  >
                    Try Again
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

// Job Prediction Component with Comprehensive Job Market Analysis
const JobPredictionComponent = () => {
  const [activeTab, setActiveTab] = useState('trending');
  const [selectedCategory, setSelectedCategory] = useState('All');
  
  const trendingAIJobs = [
    { 
      job: 'AI Engineer', 
      demand: 'Very High', 
      growth: '+45%', 
      salary: '$120k-$250k',
      description: 'Build and deploy AI systems, machine learning models, and intelligent applications',
      skills: ['Python', 'TensorFlow', 'PyTorch', 'MLOps', 'Cloud Platforms'],
      experience: '2-5 years',
      companies: ['Google', 'Microsoft', 'OpenAI', 'Meta', 'Tesla']
    },
    { 
      job: 'Machine Learning Engineer', 
      demand: 'Very High', 
      growth: '+42%', 
      salary: '$110k-$240k',
      description: 'Design, implement, and optimize machine learning algorithms and systems',
      skills: ['Python', 'Scikit-learn', 'Deep Learning', 'Statistics', 'Data Engineering'],
      experience: '2-6 years',
      companies: ['Amazon', 'Netflix', 'Uber', 'Airbnb', 'Spotify']
    },
    { 
      job: 'AI Research Scientist', 
      demand: 'High', 
      growth: '+38%', 
      salary: '$140k-$300k',
      description: 'Conduct cutting-edge research in artificial intelligence and develop new algorithms',
      skills: ['PhD in AI/ML', 'Research Publications', 'Advanced Mathematics', 'Deep Learning'],
      experience: 'PhD + 2-5 years',
      companies: ['DeepMind', 'OpenAI', 'Anthropic', 'Google Research', 'Meta AI']
    },
    { 
      job: 'Data Scientist', 
      demand: 'Very High', 
      growth: '+35%', 
      salary: '$95k-$200k',
      description: 'Extract insights from data using statistical analysis and machine learning',
      skills: ['Python/R', 'SQL', 'Statistics', 'Data Visualization', 'Business Acumen'],
      experience: '1-4 years',
      companies: ['Facebook', 'LinkedIn', 'Twitter', 'Salesforce', 'Adobe']
    },
    { 
      job: 'AI Product Manager', 
      demand: 'High', 
      growth: '+40%', 
      salary: '$130k-$220k',
      description: 'Lead AI product development and strategy, bridging technical and business needs',
      skills: ['Product Strategy', 'AI/ML Knowledge', 'User Research', 'Agile', 'Leadership'],
      experience: '3-7 years',
      companies: ['Apple', 'Tesla', 'Waymo', 'Palantir', 'Scale AI']
    },
    { 
      job: 'Computer Vision Engineer', 
      demand: 'High', 
      growth: '+36%', 
      salary: '$105k-$220k',
      description: 'Develop systems that can interpret and understand visual information',
      skills: ['OpenCV', 'TensorFlow', 'PyTorch', 'Image Processing', 'Neural Networks'],
      experience: '2-5 years',
      companies: ['Tesla', 'Waymo', 'Cruise', 'NVIDIA', 'Intel']
    },
    { 
      job: 'Natural Language Processing Engineer', 
      demand: 'High', 
      growth: '+33%', 
      salary: '$100k-$210k',
      description: 'Build systems that understand, interpret, and generate human language',
      skills: ['Transformers', 'BERT', 'GPT', 'NLTK', 'spaCy'],
      experience: '2-5 years',
      companies: ['OpenAI', 'Anthropic', 'Cohere', 'Hugging Face', 'Google']
    },
    { 
      job: 'Robotics Engineer', 
      demand: 'High', 
      growth: '+32%', 
      salary: '$90k-$190k',
      description: 'Design and develop autonomous robots and robotic systems',
      skills: ['ROS', 'C++', 'Python', 'Control Systems', 'Mechanical Engineering'],
      experience: '2-6 years',
      companies: ['Boston Dynamics', 'Tesla', 'Waymo', 'Cruise', 'iRobot']
    },
    { 
      job: 'AI Ethics Specialist', 
      demand: 'Emerging', 
      growth: '+50%', 
      salary: '$85k-$160k',
      description: 'Ensure AI systems are developed and deployed responsibly and ethically',
      skills: ['Ethics', 'Policy', 'AI Governance', 'Risk Assessment', 'Compliance'],
      experience: '1-4 years',
      companies: ['Microsoft', 'Google', 'IBM', 'Accenture', 'Deloitte']
    },
    { 
      job: 'AI Solutions Architect', 
      demand: 'High', 
      growth: '+37%', 
      salary: '$125k-$230k',
      description: 'Design end-to-end AI solutions and architectures for enterprise clients',
      skills: ['System Design', 'Cloud Architecture', 'AI/ML Platforms', 'DevOps', 'Consulting'],
      experience: '5-10 years',
      companies: ['AWS', 'Azure', 'GCP', 'IBM', 'Accenture']
    }
  ];

  const allJobPredictions = [
    // Technology & Software
    { 
      job: 'Software Engineer', 
      demand: 'Very High', 
      growth: '+25%', 
      salary: '$80k-$180k',
      category: 'Technology',
      description: 'Design, develop, and maintain software applications and systems',
      skills: ['Programming Languages', 'Software Development', 'Problem Solving', 'Team Collaboration'],
      experience: '0-5 years',
      companies: ['Google', 'Microsoft', 'Amazon', 'Apple', 'Meta']
    },
    { 
      job: 'DevOps Engineer', 
      demand: 'High', 
      growth: '+22%', 
      salary: '$95k-$170k',
      category: 'Technology',
      description: 'Bridge development and operations, automate deployment pipelines',
      skills: ['CI/CD', 'Cloud Platforms', 'Containerization', 'Infrastructure as Code'],
      experience: '2-6 years',
      companies: ['AWS', 'Azure', 'Google Cloud', 'Netflix', 'Spotify']
    },
    { 
      job: 'Cybersecurity Analyst', 
      demand: 'Very High', 
      growth: '+30%', 
      salary: '$85k-$160k',
      category: 'Technology',
      description: 'Protect organizations from cyber threats and security breaches',
      skills: ['Security Analysis', 'Risk Assessment', 'Incident Response', 'Compliance'],
      experience: '1-4 years',
      companies: ['CrowdStrike', 'Palo Alto Networks', 'FireEye', 'IBM', 'Accenture']
    },
    { 
      job: 'Cloud Architect', 
      demand: 'High', 
      growth: '+28%', 
      salary: '$110k-$200k',
      category: 'Technology',
      description: 'Design and implement cloud infrastructure solutions',
      skills: ['Cloud Platforms', 'System Design', 'Architecture', 'Cost Optimization'],
      experience: '3-7 years',
      companies: ['AWS', 'Microsoft Azure', 'Google Cloud', 'Oracle', 'IBM']
    },
    { 
      job: 'Full Stack Developer', 
      demand: 'Very High', 
      growth: '+24%', 
      salary: '$75k-$150k',
      category: 'Technology',
      description: 'Develop both frontend and backend components of web applications',
      skills: ['Frontend Frameworks', 'Backend Development', 'Database Management', 'API Design'],
      experience: '1-5 years',
      companies: ['Shopify', 'Stripe', 'Airbnb', 'Uber', 'Lyft']
    },

    // Healthcare & Medical
    { 
      job: 'Data Scientist', 
      demand: 'Very High', 
      growth: '+35%', 
      salary: '$95k-$200k',
      category: 'Healthcare',
      description: 'Extract insights from healthcare data to improve patient outcomes',
      skills: ['Python/R', 'Machine Learning', 'Statistics', 'Healthcare Analytics'],
      experience: '1-4 years',
      companies: ['Johnson & Johnson', 'Pfizer', 'Merck', 'Novartis', 'Roche']
    },
    { 
      job: 'Telehealth Coordinator', 
      demand: 'High', 
      growth: '+40%', 
      salary: '$45k-$75k',
      category: 'Healthcare',
      description: 'Facilitate remote healthcare services and patient care coordination',
      skills: ['Healthcare Systems', 'Patient Care', 'Technology Integration', 'Communication'],
      experience: '1-3 years',
      companies: ['Teladoc', 'Amwell', 'MDLive', 'Doctor on Demand', 'Cleveland Clinic']
    },
    { 
      job: 'Medical Device Engineer', 
      demand: 'High', 
      growth: '+26%', 
      salary: '$70k-$130k',
      category: 'Healthcare',
      description: 'Design and develop medical devices and equipment',
      skills: ['Biomedical Engineering', 'Regulatory Compliance', 'Product Development', 'Quality Assurance'],
      experience: '2-6 years',
      companies: ['Medtronic', 'Boston Scientific', 'Stryker', 'Abbott', 'Baxter']
    },
    { 
      job: 'Healthcare Data Analyst', 
      demand: 'High', 
      growth: '+32%', 
      salary: '$60k-$110k',
      category: 'Healthcare',
      description: 'Analyze healthcare data to improve operations and patient care',
      skills: ['Data Analysis', 'Healthcare Systems', 'SQL', 'Statistical Analysis'],
      experience: '1-4 years',
      companies: ['Kaiser Permanente', 'Mayo Clinic', 'Cleveland Clinic', 'Johns Hopkins', 'UCLA Health']
    },

    // Finance & Fintech
    { 
      job: 'Fintech Product Manager', 
      demand: 'High', 
      growth: '+38%', 
      salary: '$100k-$180k',
      category: 'Finance',
      description: 'Lead development of financial technology products and services',
      skills: ['Product Strategy', 'Financial Services', 'User Research', 'Agile Development'],
      experience: '3-7 years',
      companies: ['Stripe', 'Square', 'PayPal', 'Robinhood', 'Coinbase']
    },
    { 
      job: 'Blockchain Developer', 
      demand: 'High', 
      growth: '+45%', 
      salary: '$90k-$180k',
      category: 'Finance',
      description: 'Develop decentralized applications and blockchain solutions',
      skills: ['Solidity', 'Smart Contracts', 'Web3', 'Cryptocurrency', 'DeFi'],
      experience: '2-5 years',
      companies: ['Coinbase', 'Binance', 'Ethereum Foundation', 'Chainlink', 'Polygon']
    },
    { 
      job: 'Financial Analyst', 
      demand: 'High', 
      growth: '+20%', 
      salary: '$55k-$100k',
      category: 'Finance',
      description: 'Analyze financial data to guide business decisions and investments',
      skills: ['Financial Modeling', 'Excel', 'Data Analysis', 'Risk Assessment'],
      experience: '1-4 years',
      companies: ['Goldman Sachs', 'JPMorgan Chase', 'Morgan Stanley', 'BlackRock', 'Vanguard']
    },
    { 
      job: 'Risk Management Specialist', 
      demand: 'High', 
      growth: '+28%', 
      salary: '$70k-$130k',
      category: 'Finance',
      description: 'Identify and mitigate financial and operational risks',
      skills: ['Risk Assessment', 'Compliance', 'Financial Analysis', 'Regulatory Knowledge'],
      experience: '2-6 years',
      companies: ['Deloitte', 'PwC', 'EY', 'KPMG', 'Accenture']
    },

    // Marketing & Digital
    { 
      job: 'Digital Marketing Manager', 
      demand: 'High', 
      growth: '+26%', 
      salary: '$60k-$120k',
      category: 'Marketing',
      description: 'Develop and execute digital marketing strategies across multiple channels',
      skills: ['SEO/SEM', 'Social Media', 'Content Marketing', 'Analytics', 'Campaign Management'],
      experience: '2-5 years',
      companies: ['Google', 'Facebook', 'HubSpot', 'Salesforce', 'Adobe']
    },
    { 
      job: 'UX/UI Designer', 
      demand: 'Very High', 
      growth: '+22%', 
      salary: '$75k-$140k',
      category: 'Marketing',
      description: 'Design user experiences and interfaces for digital products',
      skills: ['Design Tools', 'User Research', 'Prototyping', 'Visual Design', 'Usability Testing'],
      experience: '1-5 years',
      companies: ['Apple', 'Google', 'Microsoft', 'Airbnb', 'Spotify']
    },
    { 
      job: 'Content Creator', 
      demand: 'High', 
      growth: '+35%', 
      salary: '$40k-$100k',
      category: 'Marketing',
      description: 'Create engaging content for social media, websites, and marketing campaigns',
      skills: ['Content Creation', 'Social Media', 'Video Production', 'Copywriting', 'Brand Management'],
      experience: '1-4 years',
      companies: ['TikTok', 'Instagram', 'YouTube', 'Netflix', 'Disney']
    },
    { 
      job: 'Growth Marketing Specialist', 
      demand: 'High', 
      growth: '+30%', 
      salary: '$65k-$125k',
      category: 'Marketing',
      description: 'Focus on user acquisition, retention, and revenue growth strategies',
      skills: ['Growth Hacking', 'A/B Testing', 'Analytics', 'Conversion Optimization', 'Retention Strategies'],
      experience: '2-5 years',
      companies: ['Shopify', 'Stripe', 'Slack', 'Zoom', 'Notion']
    },

    // Education & Training
    { 
      job: 'Online Learning Specialist', 
      demand: 'High', 
      growth: '+42%', 
      salary: '$50k-$90k',
      category: 'Education',
      description: 'Design and deliver online educational programs and courses',
      skills: ['Instructional Design', 'E-learning Platforms', 'Content Development', 'Student Engagement'],
      experience: '1-4 years',
      companies: ['Coursera', 'Udemy', 'Khan Academy', 'edX', 'MasterClass']
    },
    { 
      job: 'Educational Technology Coordinator', 
      demand: 'High', 
      growth: '+28%', 
      salary: '$55k-$95k',
      category: 'Education',
      description: 'Integrate technology into educational environments and curriculum',
      skills: ['Educational Technology', 'Curriculum Development', 'Teacher Training', 'Technology Integration'],
      experience: '2-5 years',
      companies: ['Google for Education', 'Microsoft Education', 'Apple Education', 'Canvas', 'Blackboard']
    },

    // Sustainability & Green Jobs
    { 
      job: 'Sustainability Manager', 
      demand: 'High', 
      growth: '+38%', 
      salary: '$70k-$130k',
      category: 'Sustainability',
      description: 'Develop and implement environmental sustainability initiatives',
      skills: ['Environmental Science', 'Sustainability Planning', 'Carbon Footprint Analysis', 'Regulatory Compliance'],
      experience: '2-6 years',
      companies: ['Tesla', 'Patagonia', 'Interface', 'Unilever', 'Nike']
    },
    { 
      job: 'Renewable Energy Engineer', 
      demand: 'Very High', 
      growth: '+45%', 
      salary: '$75k-$140k',
      category: 'Sustainability',
      description: 'Design and develop renewable energy systems and solutions',
      skills: ['Solar/Wind Energy', 'Energy Systems', 'Environmental Engineering', 'Project Management'],
      experience: '2-6 years',
      companies: ['Tesla', 'First Solar', 'Vestas', 'Siemens Gamesa', 'NextEra Energy']
    },

    // E-commerce & Retail
    { 
      job: 'E-commerce Manager', 
      demand: 'High', 
      growth: '+32%', 
      salary: '$60k-$120k',
      category: 'E-commerce',
      description: 'Manage online sales channels and e-commerce operations',
      skills: ['E-commerce Platforms', 'Digital Marketing', 'Inventory Management', 'Customer Experience'],
      experience: '2-5 years',
      companies: ['Amazon', 'Shopify', 'WooCommerce', 'BigCommerce', 'Magento']
    },
    { 
      job: 'Supply Chain Analyst', 
      demand: 'High', 
      growth: '+26%', 
      salary: '$55k-$100k',
      category: 'E-commerce',
      description: 'Optimize supply chain operations and logistics efficiency',
      skills: ['Supply Chain Management', 'Data Analysis', 'Logistics', 'Inventory Optimization'],
      experience: '1-4 years',
      companies: ['Amazon', 'Walmart', 'FedEx', 'UPS', 'DHL']
    },

    // Sales & Business Development
    { 
      job: 'Sales Development Representative', 
      demand: 'High', 
      growth: '+24%', 
      salary: '$45k-$80k',
      category: 'Sales',
      description: 'Generate leads and qualify prospects for sales teams',
      skills: ['Lead Generation', 'Cold Outreach', 'CRM Management', 'Sales Qualification'],
      experience: '0-3 years',
      companies: ['Salesforce', 'HubSpot', 'Zoom', 'Slack', 'Atlassian']
    },
    { 
      job: 'Business Development Manager', 
      demand: 'High', 
      growth: '+28%', 
      salary: '$70k-$130k',
      category: 'Sales',
      description: 'Identify and develop new business opportunities and partnerships',
      skills: ['Business Strategy', 'Partnership Development', 'Market Analysis', 'Negotiation'],
      experience: '3-7 years',
      companies: ['Microsoft', 'Google', 'Amazon', 'Apple', 'Meta']
    }
  ];

  const getDemandColor = (demand) => {
    switch (demand.toLowerCase()) {
      case 'very high': return '#dcfce7';
      case 'high': return '#dbeafe';
      case 'emerging': return '#fef3c7';
      default: return '#f3f4f6';
    }
  };

  const getDemandTextColor = (demand) => {
    switch (demand.toLowerCase()) {
      case 'very high': return '#166534';
      case 'high': return '#1e40af';
      case 'emerging': return '#92400e';
      default: return '#374151';
    }
  };

  const getCategoryColor = (category) => {
    switch (category) {
      case 'Technology': return '#3b82f6';
      case 'Healthcare': return '#10b981';
      case 'Finance': return '#f59e0b';
      case 'Marketing': return '#8b5cf6';
      case 'Education': return '#06b6d4';
      case 'Sustainability': return '#22c55e';
      case 'E-commerce': return '#f97316';
      case 'Sales': return '#ef4444';
      default: return '#6b7280';
    }
  };

  const categories = ['All', 'Technology', 'Healthcare', 'Finance', 'Marketing', 'Education', 'Sustainability', 'E-commerce', 'Sales'];
  
  const filteredJobs = selectedCategory === 'All' 
    ? allJobPredictions 
    : allJobPredictions.filter(job => job.category === selectedCategory);

  return (
    <div className="job-prediction-container">
      <div className="prediction-header">
        <h3>Comprehensive Job Market Predictions (Next 5 Years)</h3>
        <p>High-demand careers across all industries with salary expectations and growth projections</p>
      </div>
      
      <div className="prediction-tabs">
        <button 
          className={`tab-btn ${activeTab === 'trending' ? 'active' : ''}`}
          onClick={() => setActiveTab('trending')}
        >
          Top 10 AI Jobs
        </button>
        <button 
          className={`tab-btn ${activeTab === 'all-jobs' ? 'active' : ''}`}
          onClick={() => setActiveTab('all-jobs')}
        >
          All Industries
        </button>
      </div>

      {activeTab === 'trending' && (
        <div className="trending-jobs-section">
          <div className="jobs-intro">
            <h4>🚀 The Future of Work: AI-Powered Careers</h4>
            <p>These roles are experiencing explosive growth as AI transforms industries worldwide. Early adoption of these skills can lead to lucrative career opportunities.</p>
          </div>
          
          <div className="trending-jobs-grid">
            {trendingAIJobs.map((job, index) => (
              <div key={index} className="trending-job-card">
                <div className="job-rank">
                  <span className="rank-number">#{index + 1}</span>
                </div>
                
                <div className="job-header">
                  <h4>{job.job}</h4>
                  <span 
                    className="demand-badge"
                    style={{ 
                      backgroundColor: getDemandColor(job.demand),
                      color: getDemandTextColor(job.demand)
                    }}
                  >
                    {job.demand}
              </span>
            </div>

                <div className="job-description">
                  <p>{job.description}</p>
              </div>

                <div className="job-stats">
                  <div className="stat-row">
                    <span className="stat-label">📈 Growth (5 years)</span>
                    <span className="stat-value growth">{job.growth}</span>
              </div>
                  <div className="stat-row">
                    <span className="stat-label">💰 Salary Range</span>
                    <span className="stat-value salary">{job.salary}</span>
            </div>
                  <div className="stat-row">
                    <span className="stat-label">⏱️ Experience</span>
                    <span className="stat-value experience">{job.experience}</span>
                  </div>
                </div>

                <div className="job-skills">
                  <h5>Key Skills:</h5>
                  <div className="skills-tags">
                    {job.skills.map((skill, skillIndex) => (
                      <span key={skillIndex} className="skill-tag">{skill}</span>
                    ))}
                  </div>
                </div>

                <div className="job-companies">
                  <h5>Top Companies:</h5>
                  <div className="companies-list">
                    {job.companies.map((company, companyIndex) => (
                      <span key={companyIndex} className="company-tag">{company}</span>
                    ))}
                  </div>
                </div>

            <button className="explore-job-btn">Explore This Role</button>
          </div>
        ))}
      </div>
    </div>
      )}

      {activeTab === 'all-jobs' && (
        <div className="all-jobs-section">
          <div className="jobs-intro">
            <h4>🌍 Complete Job Market Overview</h4>
            <p>Explore high-demand careers across all major industries with detailed salary information and growth projections.</p>
      </div>
      
          <div className="category-filters">
            <h5>Filter by Industry:</h5>
            <div className="category-buttons">
              {categories.map((category) => (
                <button
                  key={category}
                  className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
                  onClick={() => setSelectedCategory(category)}
                  style={{
                    backgroundColor: selectedCategory === category ? getCategoryColor(category) : '#f8fafc',
                    color: selectedCategory === category ? 'white' : '#64748b',
                    borderColor: getCategoryColor(category)
                  }}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div className="jobs-stats">
            <div className="stat-card">
              <h4>{filteredJobs.length}</h4>
              <p>Jobs in {selectedCategory}</p>
            </div>
            <div className="stat-card">
              <h4>${Math.round(filteredJobs.reduce((acc, job) => {
                const avgSalary = (parseInt(job.salary.split('-')[0].replace('$', '').replace('k', '')) + 
                                 parseInt(job.salary.split('-')[1].replace('$', '').replace('k', ''))) / 2;
                return acc + avgSalary;
              }, 0) / filteredJobs.length)}k</h4>
              <p>Average Salary</p>
            </div>
            <div className="stat-card">
              <h4>+{Math.round(filteredJobs.reduce((acc, job) => {
                return acc + parseInt(job.growth.replace('+', '').replace('%', ''));
              }, 0) / filteredJobs.length)}%</h4>
              <p>Average Growth</p>
            </div>
        </div>
        
          <div className="all-jobs-grid">
            {filteredJobs.map((job, index) => (
              <div key={index} className="all-job-card">
                <div className="job-category-badge" style={{ backgroundColor: getCategoryColor(job.category) }}>
                  {job.category}
            </div>
                
                <div className="job-header">
                  <h4>{job.job}</h4>
                  <span 
                    className="demand-badge"
                    style={{ 
                      backgroundColor: getDemandColor(job.demand),
                      color: getDemandTextColor(job.demand)
                    }}
                  >
                    {job.demand}
                  </span>
            </div>

                <div className="job-description">
                  <p>{job.description}</p>
            </div>

                <div className="job-stats">
                  <div className="stat-row">
                    <span className="stat-label">📈 Growth (5 years)</span>
                    <span className="stat-value growth">{job.growth}</span>
          </div>
                  <div className="stat-row">
                    <span className="stat-label">💰 Salary Range</span>
                    <span className="stat-value salary">{job.salary}</span>
                  </div>
                  <div className="stat-row">
                    <span className="stat-label">⏱️ Experience</span>
                    <span className="stat-value experience">{job.experience}</span>
                  </div>
        </div>
        
                <div className="job-skills">
                  <h5>Key Skills:</h5>
                  <div className="skills-tags">
                    {job.skills.map((skill, skillIndex) => (
                      <span key={skillIndex} className="skill-tag">{skill}</span>
                    ))}
            </div>
            </div>

                <div className="job-companies">
                  <h5>Top Companies:</h5>
                  <div className="companies-list">
                    {job.companies.map((company, companyIndex) => (
                      <span key={companyIndex} className="company-tag">{company}</span>
                    ))}
          </div>
        </div>

                <button className="explore-job-btn">Explore This Role</button>
      </div>
            ))}
          </div>
        </div>
      )}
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

  const [optimizationResults, setOptimizationResults] = useState(null);
  const [isOptimizing, setIsOptimizing] = useState(false);
  const [targetJob, setTargetJob] = useState('');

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

  const optimizeResume = async () => {
    if (!targetJob.trim()) {
      alert('Please enter a target job title for optimization');
      return;
    }

    setIsOptimizing(true);
    try {
      const response = await fetch('http://localhost:5000/api/resume/optimize', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          resumeData,
          targetJob
        })
      });

      const data = await response.json();
      if (data.success) {
        setOptimizationResults(data.optimization);
      } else {
        throw new Error(data.error || 'Failed to optimize resume');
      }
    } catch (error) {
      console.error('Optimization error:', error);
      alert('Failed to optimize resume. Please try again.');
    } finally {
      setIsOptimizing(false);
    }
  };

  const applyOptimization = (section, optimizedContent) => {
    if (section === 'summary') {
      setResumeData(prev => ({ ...prev, summary: optimizedContent }));
    } else if (section === 'experience') {
      setResumeData(prev => ({ ...prev, experience: optimizedContent }));
    } else if (section === 'skills') {
      setResumeData(prev => ({ ...prev, skills: optimizedContent }));
    }
  };

  return (
    <div className="resume-builder-container">
      <div className="resume-header">
        <h3>Resume Optimizer</h3>
        <p>Use AI to optimize your resume for specific job positions. Get suggestions for keywords, improved descriptions, and ATS-friendly formatting.</p>
      </div>

      <div className="target-job-section">
        <label htmlFor="targetJob">Target Job Position:</label>
        <input 
          id="targetJob"
          type="text" 
          placeholder="e.g., Software Engineer, Data Scientist, Product Manager"
          value={targetJob}
          onChange={(e) => setTargetJob(e.target.value)}
          className="target-job-input"
        />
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
          {optimizationResults?.summary && (
            <div className="optimization-suggestion">
              <h5>AI Optimization Suggestion:</h5>
              <p>{optimizationResults.summary}</p>
              <button 
                onClick={() => applyOptimization('summary', optimizationResults.summary)}
                className="apply-btn"
              >
                Apply Suggestion
              </button>
            </div>
          )}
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
      
      {optimizationResults && (
        <div className="optimization-results">
          <h4>AI Optimization Results</h4>
          <div className="optimization-score">
            <span className="score-label">ATS Score:</span>
            <span className="score-value">{optimizationResults.atsScore || 85}/100</span>
          </div>
          <div className="optimization-suggestions">
            <h5>Key Improvements:</h5>
            <ul>
              {optimizationResults.suggestions?.map((suggestion, index) => (
                <li key={index}>{suggestion}</li>
              )) || [
                "Add more action verbs to your experience descriptions",
                "Include relevant keywords from the job posting",
                "Quantify your achievements with specific numbers",
                "Ensure consistent formatting throughout the resume"
              ].map((suggestion, index) => (
                <li key={index}>{suggestion}</li>
              ))}
            </ul>
          </div>
        </div>
      )}
      
      <div className="resume-actions">
        <button className="preview-btn">Preview Resume</button>
        <button 
          className="optimize-btn" 
          onClick={optimizeResume}
          disabled={isOptimizing}
        >
          {isOptimizing ? 'Optimizing...' : 'AI Optimize'}
        </button>
        <button className="download-btn">Download PDF</button>
      </div>
    </div>
  );
};

// Interview Preparation Component with AI Question Generation
const InterviewPrepComponent = () => {
  const [activeTab, setActiveTab] = useState('generate');
  const [activeCategory, setActiveCategory] = useState('behavioral');
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [generatedQuestions, setGeneratedQuestions] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [career, setCareer] = useState('');
  const [experienceLevel, setExperienceLevel] = useState('intermediate');
  const [questionCount, setQuestionCount] = useState(10);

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

  const generateQuestions = async () => {
    if (!career.trim()) {
      alert('Please enter a career field');
      return;
    }

    setIsGenerating(true);
    try {
      const response = await fetch('http://localhost:5000/api/generate-questions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          career: career,
          experienceLevel: experienceLevel,
          questionCount: questionCount
        })
      });

      const data = await response.json();
      if (data.success) {
        setGeneratedQuestions(data.data);
        setActiveTab('practice');
      } else {
        throw new Error(data.error || 'Failed to generate questions');
      }
    } catch (error) {
      console.error('Question generation error:', error);
      alert('Failed to generate questions. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  const nextQuestion = () => {
    const questions = generatedQuestions ? generatedQuestions.questions : questionCategories[activeCategory].questions;
    if (currentQuestion < questions.length - 1) {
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

  const getDifficultyColor = (difficulty) => {
    switch (difficulty.toLowerCase()) {
      case 'easy': return '#10b981';
      case 'medium': return '#f59e0b';
      case 'hard': return '#ef4444';
      default: return '#64748b';
    }
  };

  return (
    <div className="interview-prep-container">
      <div className="interview-header">
        <h3>AI-Powered Interview Preparation</h3>
        <p>Generate personalized interview questions and practice with AI-powered tools</p>
      </div>
      
      <div className="interview-tabs">
        <button 
          className={`tab-btn ${activeTab === 'generate' ? 'active' : ''}`}
          onClick={() => setActiveTab('generate')}
        >
          Generate Questions
        </button>
        <button 
          className={`tab-btn ${activeTab === 'practice' ? 'active' : ''}`}
          onClick={() => setActiveTab('practice')}
        >
          Practice Questions
        </button>
        <button 
          className={`tab-btn ${activeTab === 'tools' ? 'active' : ''}`}
          onClick={() => setActiveTab('tools')}
        >
          Interview Tools
        </button>
      </div>

      {activeTab === 'generate' && (
        <div className="question-generator">
          <div className="generator-form">
            <h4>Generate Personalized Interview Questions</h4>
            <div className="form-group">
              <label htmlFor="career">Career Field:</label>
              <input
                id="career"
                type="text"
                placeholder="e.g., Software Engineer, Data Scientist, Product Manager"
                value={career}
                onChange={(e) => setCareer(e.target.value)}
              />
            </div>
            
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="experience">Experience Level:</label>
                <select
                  id="experience"
                  value={experienceLevel}
                  onChange={(e) => setExperienceLevel(e.target.value)}
                >
                  <option value="entry">Entry Level</option>
                  <option value="intermediate">Intermediate</option>
                  <option value="senior">Senior</option>
                  <option value="executive">Executive</option>
                </select>
              </div>
              
              <div className="form-group">
                <label htmlFor="count">Number of Questions:</label>
                <select
                  id="count"
                  value={questionCount}
                  onChange={(e) => setQuestionCount(parseInt(e.target.value))}
                >
                  <option value={5}>5 Questions</option>
                  <option value={10}>10 Questions</option>
                  <option value={15}>15 Questions</option>
                  <option value={20}>20 Questions</option>
                </select>
              </div>
            </div>
            
            <button 
              className="generate-btn"
              onClick={generateQuestions}
              disabled={isGenerating}
            >
              {isGenerating ? 'Generating Questions...' : 'Generate Questions'}
            </button>
          </div>
        </div>
      )}

      {activeTab === 'practice' && (
        <div className="question-practice">
          {generatedQuestions ? (
            <div className="ai-generated-questions">
              <div className="questions-header">
                <h4>AI-Generated Questions for {generatedQuestions.career}</h4>
                <span className="experience-level">{generatedQuestions.experienceLevel} Level</span>
              </div>
              
              <div className="question-navigation">
                <button className="nav-btn" onClick={prevQuestion} disabled={currentQuestion === 0}>
                  Previous
                </button>
                <span className="question-counter">
                  Question {currentQuestion + 1} of {generatedQuestions.questions.length}
                </span>
                <button className="nav-btn" onClick={nextQuestion}>
                  Next
                </button>
              </div>
              
              <div className="question-card">
                <div className="question-meta">
                  <span 
                    className="difficulty-badge"
                    style={{ backgroundColor: getDifficultyColor(generatedQuestions.questions[currentQuestion].difficulty) }}
                  >
                    {generatedQuestions.questions[currentQuestion].difficulty}
                  </span>
                  <span className="category-badge">
                    {generatedQuestions.questions[currentQuestion].category}
                  </span>
                </div>
                <h5>{generatedQuestions.questions[currentQuestion].question}</h5>
                <div className="question-tips">
                  <strong>💡 Tips:</strong> {generatedQuestions.questions[currentQuestion].tips}
                </div>
                <button className="practice-btn">Start Practice</button>
              </div>
            </div>
          ) : (
            <div className="traditional-questions">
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
          )}
        </div>
      )}
        
      {activeTab === 'tools' && (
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
      )}
    </div>
  );
};

export default Dashboard;
