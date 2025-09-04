# QuizMaster - Interactive Quiz Application

A modern, production-ready React quiz application with clean UI, real-time scoring, comprehensive results, and accessibility features.

## ✨ Features

### Core Functionality
- **Interactive Quiz Flow**: One question at a time with 4 multiple choice options
- **Real-time Progress**: Visual progress bar and question counter
- **Smart Navigation**: Previous/Next controls with answer validation
- **Comprehensive Scoring**: Immediate feedback and detailed results
- **Results Summary**: Per-question breakdown with correct/incorrect indicators
- **High Score Tracking**: LocalStorage-based leaderboard system

### User Experience
- **Responsive Design**: Seamless experience on mobile and desktop
- **Accessibility**: Full keyboard navigation, ARIA labels, screen reader support
- **Clean UI**: Modern design with smooth animations and transitions
- **Multiple Difficulties**: Easy, Medium, and Hard question sets
- **Error Handling**: Graceful fallbacks and retry mechanisms

### Technical Features
- **TypeScript**: Full type safety and IntelliSense support
- **API Integration**: Open Trivia Database with local JSON fallback
- **Testing**: Vitest + React Testing Library test suite
- **Performance**: Optimized builds with Vite bundler
- **SEO**: Proper meta tags and semantic HTML structure

## 🛠 Tech Stack

- **Framework**: React 18 + TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS + Custom Design System
- **Routing**: React Router v6
- **State Management**: React Hooks (useState, useEffect, useMemo)
- **Testing**: Vitest + React Testing Library + Jest DOM
- **Linting**: ESLint + TypeScript ESLint
- **Font**: Inter (Google Fonts)

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ and npm

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd quiz-app
```

2. Install dependencies:
```bash
npm install
```

3. Start development server:
```bash
npm run dev
```

4. Open [http://localhost:8080](http://localhost:8080) in your browser

### Available Scripts

```bash
npm run dev        # Start development server
npm run build      # Create production build
npm run preview    # Preview production build locally
npm run test       # Run test suite
npm run lint       # Run ESLint
npm run type-check # Run TypeScript check
```

## 🏗 Architecture Overview

### Project Structure
```
src/
├── components/          # Reusable UI components
│   ├── Header.tsx       # App header with logo and difficulty badge
│   ├── ProgressBar.tsx  # Quiz progress indicator
│   ├── QuestionCard.tsx # Question display component
│   ├── OptionsList.tsx  # Answer options with accessibility
│   ├── Controls.tsx     # Navigation buttons
│   ├── Spinner.tsx      # Loading state component
│   └── ErrorState.tsx   # Error handling component
├── pages/               # Route components
│   ├── Home.tsx         # Welcome screen with difficulty selection
│   ├── Quiz.tsx         # Main quiz interface
│   └── Results.tsx      # Results summary and breakdown
├── lib/                 # Utilities and business logic
│   ├── types.ts         # TypeScript interfaces
│   ├── api.ts           # API integration with fallbacks
│   ├── storage.ts       # LocalStorage high score management
│   ├── decodeHtml.ts    # HTML entity decoding
│   └── shuffle.ts       # Array shuffling utilities
├── data/
│   └── questions.json   # Fallback questions
└── test/                # Test files
    ├── setup.ts         # Test configuration
    ├── Quiz.test.tsx    # Quiz component tests
    └── OptionsList.test.tsx # Options component tests
```

### State Management
- **Quiz State**: Managed in `Quiz.tsx` with React hooks
- **Question Navigation**: Index-based with answer persistence
- **Results**: Passed via React Router state
- **High Scores**: Persisted in localStorage with utility functions

### Data Flow
1. **Question Loading**: Fetch from Open Trivia DB → Normalize → Fallback if needed
2. **Answer Selection**: Store in state → Enable navigation → Validate completeness
3. **Navigation**: Previous/Next with answer persistence → Progress tracking
4. **Results**: Calculate score → Save high score → Display breakdown

### Accessibility Features
- **Keyboard Navigation**: Full arrow key and Enter/Space support
- **Screen Reader**: ARIA labels, roles, and live regions
- **Focus Management**: Visible focus indicators and logical tab order
- **Color Contrast**: WCAG AA compliant color combinations
- **Semantic HTML**: Proper heading hierarchy and form elements

## 🧪 Testing

### Test Coverage
- **Component Rendering**: All components render correctly
- **User Interactions**: Option selection, navigation, form submission
- **State Management**: Quiz state updates and persistence
- **API Integration**: Success and failure scenarios with fallbacks
- **Accessibility**: Keyboard navigation and ARIA attributes

### Running Tests
```bash
npm run test              # Run all tests
npm run test -- --watch   # Run tests in watch mode
npm run test -- Quiz      # Run specific test file
```

## 🌐 API Integration

### Open Trivia Database
- **Base URL**: `https://opentdb.com/api.php`
- **Parameters**: Amount, difficulty, type (multiple choice)
- **Encoding**: URL3986 to handle special characters
- **Fallback**: Local JSON file if API fails

### Data Normalization
- **HTML Decoding**: Clean question and answer text
- **Option Shuffling**: Randomize answer order while tracking correct index
- **Type Safety**: Convert raw API data to typed interfaces

## 🚢 Deployment

### Vercel (Recommended)
1. Connect your GitHub repository to Vercel
2. Configure build settings:
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Install Command**: `npm install`
3. Deploy automatically on every push to main branch

### Manual Build
```bash
npm run build    # Creates dist/ folder
npm run preview  # Test production build locally
```

## 📊 Performance & SEO

### Optimization
- **Bundle Splitting**: Automatic code splitting with Vite
- **Asset Optimization**: Optimized images and fonts
- **Tree Shaking**: Unused code elimination
- **Lazy Loading**: Dynamic imports for better performance

### SEO Features
- **Meta Tags**: Proper title, description, and Open Graph tags
- **Semantic HTML**: Structured markup for better crawling
- **Accessibility**: Screen reader friendly for better indexing
- **Mobile Friendly**: Responsive design for mobile SEO

## 🔧 Configuration

### Environment Variables
No environment variables required for basic functionality. All configuration is built into the application.

### Customization
- **Questions**: Edit `src/data/questions.json` for custom fallback questions
- **Styling**: Modify `src/index.css` for design system changes
- **API**: Update `src/lib/api.ts` for different question sources

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines
- Follow TypeScript best practices
- Maintain test coverage for new features
- Use semantic commit messages
- Update documentation for new features

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- **Open Trivia Database** for providing free trivia questions
- **Lucide React** for beautiful icons
- **Tailwind CSS** for utility-first styling
- **Vite** for fast development and building

---

Built with ❤️ using React, TypeScript, and modern web technologies.