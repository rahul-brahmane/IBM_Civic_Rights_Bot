# 🏛️ IBM Civic Rights FAQ Bot

An AI-powered chatbot that helps Indian citizens understand their civic and legal rights. Built for **SDG 16 - Peace, Justice and Strong Institutions** with multilingual support and modern web technologies.

![Civic Rights Bot](https://img.shields.io/badge/SDG-16-blue) ![Next.js](https://img.shields.io/badge/Next.js-15-black) ![AI](https://img.shields.io/badge/AI-Google%20Gemini-green) ![Multilingual](https://img.shields.io/badge/Languages-3-purple)

## ✨ Features

- **🤖 AI-Powered Responses**: Google Gemini API integration for intelligent answers
- **🌍 Multilingual Support**: English, Hindi, and Marathi
- **📱 Responsive Design**: Mobile-first approach with modern UI
- **🌙 Dark/Light Mode**: Theme toggle for better user experience
- **⚡ Real-time Chat**: Instant responses with typing indicators
- **📊 Analytics Dashboard**: Basic usage tracking and admin panel
- **🔒 Privacy-Focused**: No personal data collection
- **♿ Accessible**: WCAG compliant design

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- npm, yarn, or pnpm
- Google Gemini API key

### Installation

1. **Clone and install dependencies**

```bash
npm install
```

2. **Set up environment variables**

```bash
cp .env.example .env.local
```

Edit `.env.local` with your Google Gemini API key:

```env
GOOGLE_GEMINI_API_KEY=your_gemini_api_key_here
```

3. **Run the development server**

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the application.

## 🏗️ Project Structure

```
```
IBM_Civic_Rights_Bot/
├── src/                 # Next.js App Router pages
│   ├── app/                 # Next.js App Router pages
│   │   ├── api/chat/       # API endpoints
│   │   ├── chat/           # Chat page
│   │   └── layout.js       # Root layout
│   ├── components/         # Reusable React components
│   ├── contexts/           # React Context providers
│   ├── data/              # Static data and knowledge base
│   ├── hooks/             # Custom React hooks
│   └── lib/               # Utility functions and API clients
├── public/                # Static assets
└── ...config files
```
```

## 🧠 Knowledge Base

The bot covers essential civic rights topics:

- **Arrest Rights** (Article 22)
- **Right to Information** (RTI Act 2005)
- **Police Search Procedures**
- **Filing FIR**
- **Voting Rights**
- **Consumer Protection**
- **Domestic Violence Laws**
- **Child Labor Laws**

## 🌐 Multilingual Support

- **English**: Default language
- **Hindi**: हिंदी में उत्तर
- **Marathi**: मराठीत उत्तरे

## 🎨 Tech Stack

- **Frontend**: Next.js 15, React 19, Tailwind CSS
- **AI**: Google Gemini API
- **Icons**: Lucide React
- **Animations**: Framer Motion
- **Language**: JavaScript (ES2022+)
- **Styling**: Tailwind CSS with custom components
- **State Management**: React Hooks + localStorage

## 📱 Pages Overview

### 🏠 Home Page

- Hero section with SDG 16 branding
- Feature highlights
- Call-to-action buttons

### 💬 Chat Page

- Real-time AI chat interface
- Example questions sidebar
- Message history management
- Language selection

### ℹ️ About Page

- SDG 16 mission details
- How the bot works
- Feature explanations
- FAQ section

### ⚙️ Admin Page

- Usage analytics dashboard
- Knowledge base management
- System settings
- Data export functionality

## 🔧 Configuration

### Environment Variables

```env
# Required
GOOGLE_GEMINI_API_KEY=your_gemini_api_key_here

# Optional
NEXT_PUBLIC_APP_NAME="Civic Rights FAQ Bot"
NEXT_PUBLIC_SDG_FOCUS="SDG 16 - Peace, Justice and Strong Institutions"
NODE_ENV=development
```

### API Endpoints

- `POST /api/chat` - Send questions to AI assistant
- Handles question validation
- Returns AI responses in requested language
- Includes error handling and fallbacks

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy automatically

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/rahul-brahmane/IBM_Civic_Rights_Bot)

### Other Platforms

The app can be deployed on any platform supporting Next.js:

- Netlify
- Railway
- Heroku
- AWS Amplify

## 🔒 Security & Privacy

- No personal data collection
- Client-side data storage only
- API key security best practices
- Input validation and sanitization
- Rate limiting considerations

## 🤝 Contributing

We welcome contributions! Please see our contributing guidelines:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 Legal Disclaimer

⚖️ **Important**: This tool provides general information only and should not be considered as legal advice. For specific legal matters, please consult qualified legal professionals.

## 🆘 Support

- **Emergency**: 100 (Police)
- **Women Helpline**: 181
- **Child Helpline**: 1098
- **RTI Portal**: [rtionline.gov.in](https://rtionline.gov.in)

## 📋 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🎯 SDG Impact

This project contributes to UN Sustainable Development Goal 16:

> **Peace, Justice and Strong Institutions** - Promote peaceful and inclusive societies for sustainable development, provide access to justice for all and build effective, accountable and inclusive institutions at all levels.

---

<div align="center">

**Built with ❤️ for civic empowerment**

[🌟 Star this project](../../stargazers) | [🐛 Report Issues](../../issues) | [💡 Request Features](../../issues)

</div>
