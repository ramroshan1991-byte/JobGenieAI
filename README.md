# JobGenieAI ✨ - AI-Powered Job Search Command Center

An intelligent, AI-driven job search platform with advanced features for resume analysis, job matching, and career development.

## 🚀 Features

### Smart Resumes
- **Resume Upload & Analysis** - Upload PDF resumes for instant AI analysis
- **Market Fit Scoring** - Get a percentage score showing how well your resume matches current job market demands
- **ATS Readiness Check** - Verify if your resume passes Applicant Tracking System filters
- **Strengths Identification** - AI highlights key strengths in your resume
- **Missing Keywords** - Suggestions for skills and keywords to add for better job matching
- **Smart Cover Letter Generation** - Generate personalized cover letters based on your resume analysis

### Additional Features
- **Active Pipeline Management** - Track your job applications
- **Interview Prep Coach** - AI-powered interview preparation
- **Auto Apply Bots** - Automated job application assistance
- **Skill Gap Analyzer** - Identify skills gaps for target positions
- **Networking Agent** - AI networking recommendations
- **Analytics Dashboard** - Detailed insights into your job search progress

## 🛠 Tech Stack

- **Frontend**: React 18 + TypeScript
- **Build Tool**: Vite 5.0
- **State Management**: Zustand
- **Styling**: Tailwind CSS
- **UI Components**: Lucide React Icons
- **Database**: IndexedDB
- **Theming**: Custom React Context (Dark/Light Mode)

## 📋 Prerequisites

- Node.js (v16 or higher)
- npm or yarn package manager
- Git

## 🏃 Getting Started

### Installation

1. Clone the repository:
```bash
git clone https://github.com/ramroshan1991-byte/JobGenieAI.git
cd JobGenieAI
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to:
```
http://localhost:5173/
```

## 📦 Project Structure

```
src/
├── components/          # Reusable React components
├── contexts/           # Theme and context providers
├── db/                # Database operations (IndexedDB)
├── pages/             # Page components (Dashboard, SmartResumes, etc.)
├── store/             # Zustand store for state management
├── App.tsx            # Main App component
├── main.tsx           # Entry point
└── index.css          # Global styles
```

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint (if configured)

## 🎨 Theme Support

The application supports both dark and light themes with smooth transitions. Users can toggle themes from the settings page.

## 💾 State Management

Uses Zustand for global state management including:
- Job listings and applications
- Resume data
- Chat history
- User settings and preferences
- Toast notifications

## 🗄 Data Persistence

Data is persisted locally using IndexedDB for offline functionality and faster load times.

## 🚀 Smart Resumes Feature

The Smart Resumes feature provides:
1. **PDF Upload** - Securely upload your resume
2. **AI Analysis** - Instant feedback on your resume
3. **Market Fit Score** - Percentage indicating job market compatibility
4. **ATS Check** - Ensure ATS system compatibility
5. **Strengths & Keywords** - Get specific improvement suggestions
6. **Cover Letter Generation** - Create tailored cover letters

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👤 Author

**Rammac**
- GitHub: [@ramroshan1991-byte](https://github.com/ramroshan1991-byte)

## 🤝 Support

For support, please open an issue on the GitHub repository.

---

**JobGenieAI** - Your AI-powered job search companion 🚀
