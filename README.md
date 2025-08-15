# AI Readiness Assessment Tool

A modern, interactive assessment tool to evaluate your organization's readiness to adopt and scale AI effectively across seven key competency domains. Built with Next.js 15, TypeScript, and beautiful UI components.

![AI Readiness Assessment](https://img.shields.io/badge/AI-Readiness%20Assessment-blue)
![Next.js](https://img.shields.io/badge/Next.js-15-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-3.4-38B2AC)

## 🚀 Features

### Assessment Framework
- **28 Research-Based Questions**: Comprehensive assessment covering all aspects of AI readiness
- **7 Competency Domains**:
  - 🧠 **Mindset & Ethics** - Ethical AI principles and augmentation mindset
  - 🛡️ **Governance & Risk** - AI governance structures and risk management
  - 🎯 **Opportunity Discovery & Portfolio** - Use case identification and portfolio management
  - ⚙️ **Workflow Integration & Prompting** - AI tool integration and prompt engineering
  - ✅ **Verification & Quality** - Output verification and quality control
  - ⚡ **Execution Discipline (4DX)** - Goal setting and accountability
  - 👥 **Culture & Change (Trust & Inclusion)** - Change management and inclusive AI adoption

### User Experience
- **Progressive Assessment Flow**: Domain-by-domain presentation for focused evaluation
- **Real-time Progress Tracking**: Visual indicators showing completion status
- **Role-based Filtering**: Questions tailored to Executives, Managers, Teams, IT, and HR
- **Mobile Responsive**: Fully optimized for all device sizes
- **Dark Mode Support**: Automatic theme switching based on system preferences

### Visualization & Analytics
- **Interactive Charts**:
  - 📊 Bar charts with domain-specific colors
  - 🎯 Radar chart for competency visualization
  - 🥧 Pie chart for score distribution
  - 📈 Area chart for progression tracking
  - ⭕ Radial progress indicators
- **Maturity Matrix**: Visual representation of AI readiness journey
- **AI-Powered Insights**: Smart recommendations based on assessment results

### Export & Reporting
- **PDF Export**: Professional PDF reports with formatted output
- **JSON Export**: Raw data export for tracking and analysis
- **Shareable Results**: Easy sharing of assessment outcomes

## 🎨 Design Features

### Domain-Specific Color System
Each domain has its own professional color palette:
- **Mindset & Ethics**: Purple (#8B5CF6) - Wisdom and consciousness
- **Governance & Risk**: Red (#EF4444) - Protection and security
- **Opportunity Discovery**: Amber (#F59E0B) - Discovery and innovation
- **Workflow Integration**: Emerald (#10B981) - Growth and integration
- **Verification & Quality**: Blue (#3B82F6) - Trust and quality
- **Execution Discipline**: Pink (#EC4899) - Energy and execution
- **Culture & Change**: Teal (#14B8A6) - Collaboration and inclusivity

### UI Enhancements
- **Gradient Headers**: Rich gradient backgrounds using domain colors
- **Smooth Animations**: Framer Motion for delightful transitions
- **Accessibility**: WCAG compliant with proper contrast ratios
- **Interactive Elements**: Hover effects and visual feedback

## 🛠️ Tech Stack

- **Framework**: [Next.js 15](https://nextjs.org/) with App Router
- **Language**: [TypeScript](https://www.typescriptlang.org/) for type safety
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) v4 for utility-first styling
- **UI Components**: [shadcn/ui](https://ui.shadcn.com/) for beautiful, accessible components
- **Animations**: [Framer Motion](https://www.framer.com/motion/) for smooth transitions
- **Charts**: [Recharts](https://recharts.org/) for data visualization
- **PDF Generation**: [jsPDF](https://github.com/parallax/jsPDF) for report export
- **Icons**: [Lucide React](https://lucide.dev/) for consistent iconography

## 📥 Installation

### Prerequisites

- Node.js 18.0 or higher
- npm, yarn, or pnpm

### Setup

1. Clone the repository:
```bash
git clone https://github.com/CryptoJym/ai-readiness-assessment.git
cd ai-readiness-assessment
```

2. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
```

3. Run the development server:
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## 📖 Usage Guide

### Taking the Assessment

1. **Landing Page**: Review the assessment overview and click "Start Assessment"
2. **Domain Navigation**: Progress through each of the 7 domains
3. **Rating Questions**: Use the 5-point scale to rate your organization's practices:
   - 1: Strongly disagree / not in place
   - 2: Disagree / rare or ad-hoc
   - 3: Neutral / emerging practice
   - 4: Agree / consistently practiced
   - 5: Strongly agree / exemplary standard
4. **Review Results**: Explore comprehensive visualizations and insights
5. **Export & Share**: Download PDF report or JSON data

### Understanding Scores

- **4.6–5.0 (Exemplary)** 🌟: World-class practices; mentor others
- **3.6–4.5 (Mature)** 🎯: Broadly implemented; focus on refinement
- **2.6–3.5 (Emerging)** 📈: Some practices exist; targeted improvement needed
- **1.0–2.5 (Needs Improvement)** ⚠️: Little structure; immediate investment required

## 🏗️ Project Structure

```
ai-readiness-assessment/
├── app/                        # Next.js app directory
│   ├── layout.tsx             # Root layout with providers
│   ├── page.tsx               # Landing page component
│   └── globals.css            # Global styles and CSS variables
├── components/                 # React components
│   ├── assessment-form.tsx    # Main assessment questionnaire
│   ├── assessment-results.tsx # Results visualization dashboard
│   └── ui/                    # Reusable UI components
├── lib/                       # Utilities and core data
│   ├── assessment-data.ts     # Questions, domains, and colors
│   └── utils.ts              # Helper functions
├── public/                    # Static assets
└── package.json              # Dependencies and scripts
```

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import the project in [Vercel](https://vercel.com)
3. Deploy with zero configuration

### Other Platforms

The app can be deployed to any platform supporting Next.js:
- Netlify
- AWS Amplify
- Railway
- Render
- Docker containers

### Build Commands

```bash
# Build for production
npm run build

# Start production server
npm start

# Export static site (if needed)
npm run build && npm run export
```

## 🔧 Customization

### Modifying Questions
Edit `lib/assessment-data.ts` to customize:
- Assessment questions
- Domain definitions
- Scoring thresholds
- Color schemes

### Styling
- Update Tailwind classes in components
- Modify CSS variables in `app/globals.css`
- Adjust theme colors in `tailwind.config.ts`

### Adding Features
- Create new components in `components/`
- Add new routes in `app/`
- Extend data structures in `lib/`

## 📊 Development Highlights

### Recent Improvements
- ✅ Fixed radio button selection issues affecting multiple questions
- ✅ Enhanced text spacing in card headers and descriptions
- ✅ Added auto-scroll functionality between domain pages
- ✅ Improved chart label readability with larger fonts
- ✅ Added conditional rendering for empty strength sections
- ✅ Optimized radial chart proportions for better visibility
- ✅ Implemented mobile-responsive grid layouts
- ✅ Added professional PDF export with domain-aware formatting
- ✅ Integrated domain-specific color system across all visualizations
- ✅ Fixed UI issues: header spacing, text contrast, radio button states
- ✅ Reduced highlight brightness for better user experience

### Performance Optimizations
- Lazy loading for chart components
- Optimized bundle size with tree shaking
- Image optimization with Next.js Image component
- Efficient state management with React hooks

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request. For major changes, please open an issue first to discuss what you would like to change.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Assessment framework based on AI readiness research
- UI components from [shadcn/ui](https://ui.shadcn.com/)
- Icons from [Lucide](https://lucide.dev/)
- Built with [Next.js](https://nextjs.org/) and [Tailwind CSS](https://tailwindcss.com/)

## 📞 Support

For support, please open an issue in the GitHub repository or contact the maintainers.

---

Built with ❤️ for organizations embarking on their AI transformation journey
