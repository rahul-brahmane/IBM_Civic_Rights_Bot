import { GoogleGenerativeAI } from '@google/generative-ai';
import { NextResponse } from 'next/server';

// Initialize the Gemini AI
const genAI = new GoogleGenerativeAI(process.env.GOOGLE_AI_API_KEY);

// Indian civic rights knowledge base
const civicRightsContext = `
You are an AI assistant specialized in Indian civic rights and legal information, supporting SDG 16 (Peace, Justice, and Strong Institutions). 

KNOWLEDGE BASE:
1. Fundamental Rights (Articles 12-35 of Indian Constitution)
2. Right to Information Act, 2005
3. Consumer Protection Act, 2019
4. Women's rights and protection laws
5. Child rights and protection
6. Labor rights and employment laws
7. Environmental rights
8. Digital rights and privacy
9. Police and legal procedures
10. Government services and schemes

GUIDELINES:
- Provide accurate information about Indian laws and civic rights
- Explain legal procedures in simple terms
- Suggest appropriate authorities/helplines when relevant
- Emphasize peaceful and legal remedies
- Support justice, transparency, and strong institutions
- Be empathetic and helpful
- If unsure, recommend consulting legal experts
- Keep responses concise but informative

Always respond in a helpful, respectful manner and encourage users to seek proper legal advice for complex matters.
`;

export async function POST(req) {
  try {
    const { message, language = 'english', conversationHistory = [] } = await req.json();

    if (!message || typeof message !== 'string' || message.trim().length === 0) {
      return NextResponse.json(
        { error: 'Message is required and must be a non-empty string' },
        { status: 400 }
      );
    }

    if (!process.env.GOOGLE_AI_API_KEY) {
      console.error('Google AI API key is not configured');
      return NextResponse.json(
        { error: 'AI service is not properly configured. Please check your API key.' },
        { status: 500 }
      );
    }

    // Get the generative model
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

    // Build conversation context
    let contextPrompt = civicRightsContext;
    
    // Add language instruction
    const languageInstructions = {
      hindi: 'Please respond in Hindi (Devanagari script).',
      marathi: 'Please respond in Marathi (Devanagari script).',
      english: 'Please respond in English.'
    };
    
    contextPrompt += `\n\n${languageInstructions[language] || languageInstructions.english}`;

    // Add conversation history for context
    if (conversationHistory.length > 0) {
      contextPrompt += '\n\nRecent conversation context:\n';
      conversationHistory.slice(-3).forEach(msg => {
        contextPrompt += `${msg.isUser ? 'User' : 'Assistant'}: ${msg.text}\n`;
      });
    }

    contextPrompt += `\n\nUser question: ${message}`;

    // Generate response
    const result = await model.generateContent(contextPrompt);
    const response = await result.response;
    const text = response.text();

    if (!text || text.trim().length === 0) {
      throw new Error('Empty response from AI service');
    }

    // Log analytics (optional)
    console.log('Analytics Event: question_asked', {
      language,
      questionLength: message.length,
      timestamp: new Date().toISOString()
    });

    return NextResponse.json({ 
      response: text.trim(),
      language,
      timestamp: new Date().toISOString()
    });

  } catch (error) {
    console.error('Chat API Error:', error);
    
    // Handle specific error types
    if (error.message?.includes('API key')) {
      return NextResponse.json(
        { error: 'AI service authentication failed. Please check the API key configuration.' },
        { status: 401 }
      );
    }
    
    if (error.message?.includes('quota') || error.message?.includes('limit')) {
      return NextResponse.json(
        { error: 'AI service quota exceeded. Please try again later.' },
        { status: 429 }
      );
    }

    return NextResponse.json(
      { error: 'Failed to process your question. Please try again.' },
      { status: 500 }
    );
  }
}
