# Copilot Instructions for Civic Rights FAQ Bot

<!-- Use this file to provide workspace-specific custom instructions to Copilot. For more details, visit https://code.visualstudio.com/docs/copilot/copilot-customization#_use-a-githubcopilotinstructionsmd-file -->

## Project Overview

This is a Next.js web application for a Civic Rights FAQ Bot focused on SDG 16 (Peace, Justice, and Strong Institutions). The app helps users in India understand their civic and legal rights through AI-powered responses.

## Tech Stack

- **Frontend**: Next.js with App Router, JavaScript (no TypeScript)
- **Styling**: Tailwind CSS with responsive design
- **AI Integration**: Google Gemini API
- **Icons**: Lucide React
- **Animations**: Framer Motion
- **Multilingual**: English, Hindi, Marathi support

## Key Features

- Chat interface with AI-powered responses
- Multilingual support with language toggle
- Dark/light mode theme toggle
- Responsive mobile-first design
- SDG 16 themed UI with blue/purple color palette
- Knowledge base limited to Indian civic rights

## Code Guidelines

- Use JavaScript only (no TypeScript)
- Follow modern React patterns with hooks
- Use Tailwind CSS for styling
- Implement proper error handling for API calls
- Ensure accessibility compliance
- Use semantic HTML elements
- Maintain consistent code formatting

## API Integration

- Use Google Gemini API for AI responses
- Implement proper prompt engineering for civic rights context
- Include rate limiting and error handling
- Support multilingual responses

## File Structure

- `src/app/` - App Router pages and layouts
- `src/components/` - Reusable React components
- `src/lib/` - Utility functions and API clients
- `src/data/` - Static data and knowledge base
- `src/hooks/` - Custom React hooks
