# Career Advisor Website

A comprehensive career development platform built with React, featuring AI-powered guidance, skill assessments, and personalized learning roadmaps.

## 🚀 Features

### Authentication
- **Modern Login/Signup Pages**: Beautiful, responsive authentication with form validation
- **Secure Routing**: Protected routes with React Router
- **User Session Management**: Persistent login state

### Dashboard & Core Features
- **Interactive Dashboard**: Comprehensive overview with statistics and quick access to all features
- **24/7 AI Chat Mentor**: Real-time career guidance and mentorship
- **Comprehensive Skill Assessment**: Multi-step skill evaluation with detailed results
- **Dynamic Learning Roadmap**: Personalized learning paths for different career goals
- **Soft Skills Preparation**: Interactive modules for developing essential interpersonal skills
- **AI-Powered Job Prediction**: Future job market analysis and opportunity predictions
- **Personal Brand Builder**: Tools for building and enhancing professional presence
- **Resume & Interview Preparation**: Complete optimization tools for career advancement

## 🛠️ Technology Stack

- **Frontend**: React 19.1.1
- **Routing**: React Router DOM 7.9.1
- **Animations**: Framer Motion 12.23.16
- **Styling**: Custom CSS with modern design patterns
- **Icons**: Lucide React
- **Charts**: Recharts (for future data visualization)
- **Forms**: React Hook Form (for enhanced form handling)

## 📦 Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd career-advisor
```

2. Install dependencies:
```bash
npm install --legacy-peer-deps
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## 🎨 Design Features

- **Modern UI/UX**: Clean, professional design with smooth animations
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices
- **Dark/Light Theme Support**: Adaptive color schemes
- **Accessibility**: WCAG compliant with keyboard navigation and screen reader support
- **Performance Optimized**: Lazy loading and efficient rendering

## 📱 Responsive Breakpoints

- **Mobile**: < 480px
- **Tablet**: 480px - 768px
- **Desktop**: 768px - 1024px
- **Large Desktop**: > 1024px

## 🎯 Key Components

### Authentication (`/src/components/Auth.js`)
- Toggle between login and signup
- Form validation with real-time feedback
- Beautiful gradient backgrounds and animations
- Feature highlights for new users

### Dashboard (`/src/components/Dashboard.js`)
- Sidebar navigation with feature icons
- Overview dashboard with statistics
- Individual feature modules
- Responsive mobile navigation

### Feature Modules
1. **AI Chat**: Real-time messaging interface
2. **Skill Assessment**: Multi-step questionnaire with progress tracking
3. **Learning Roadmap**: Career path visualization
4. **Soft Skills**: Interactive skill development modules
5. **Job Prediction**: Market analysis and trend predictions
6. **Personal Brand**: LinkedIn and online presence optimization
7. **Resume/Interview**: Comprehensive preparation tools

## 🔧 Customization

### Adding New Features
1. Create a new component in `/src/components/`
2. Add the feature to the `features` array in `Dashboard.js`
3. Implement the component logic and styling
4. Add navigation and routing as needed

### Styling
- Global styles: `/src/App.css`
- Component-specific styles: `/src/components/[Component].css`
- Utility classes available for quick styling
- CSS custom properties for theming

### Configuration
- Update feature descriptions in `Dashboard.js`
- Modify career paths in the learning roadmap
- Customize skill assessment questions
- Adjust AI chat responses

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

This creates an optimized production build in the `build` folder.

### Deploy to Netlify
1. Connect your repository to Netlify
2. Set build command: `npm run build`
3. Set publish directory: `build`

### Deploy to Vercel
1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`
3. Follow the prompts

## 📊 Future Enhancements

- [ ] Backend API integration
- [ ] User authentication with JWT
- [ ] Real AI integration for chat and predictions
- [ ] Progress tracking and analytics
- [ ] Social features and community
- [ ] Mobile app version
- [ ] Advanced resume parsing
- [ ] Video interview practice
- [ ] Industry-specific modules

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit changes: `git commit -am 'Add feature'`
4. Push to branch: `git push origin feature-name`
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For support, email support@careeradvisor.com or create an issue in the repository.

---

**Built with ❤️ for career development and growth**