import { GoogleGenerativeAI } from "@google/generative-ai";
import { knowledgeBase } from "@/data/knowledgeBase";

// Initialize Google Gemini AI
const genAI = new GoogleGenerativeAI(process.env.GOOGLE_GEMINI_API_KEY);

export class GeminiService {
  constructor() {
    this.model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
  }

  async getCivicRightsResponse(question, language = "English") {
    try {
      // Enhance the question context
      const enhancedQuestion = this.enhanceQuestionContext(question, language);
      const prompt = this.buildPrompt(enhancedQuestion, language);

      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();

      // Post-process the response for better formatting
      const formattedResponse = this.formatResponse(text, language);

      return {
        success: true,
        response: formattedResponse,
        category: this.categorizeQuestion(question),
        timestamp: new Date().toISOString(),
      };
    } catch (error) {
      console.error("Gemini API Error:", error);
      return {
        success: false,
        error: this.getErrorMessage(language),
        timestamp: new Date().toISOString(),
      };
    }
  }

  enhanceQuestionContext(question, language) {
    const questionLower = question.toLowerCase();
    
    // Add context for common question patterns
    if (questionLower.includes('arrest') || questionLower.includes('गिरफ्तार') || questionLower.includes('अटक')) {
      return `${question}\n\nContext: This question is about arrest procedures and rights during arrest in India.`;
    }
    
    if (questionLower.includes('fir') || questionLower.includes('police') || questionLower.includes('पुलिस')) {
      return `${question}\n\nContext: This question is about police procedures and filing complaints.`;
    }
    
    if (questionLower.includes('domestic violence') || questionLower.includes('घरेलू हिंसा') || questionLower.includes('कौटुंबिक हिंसा')) {
      return `${question}\n\nContext: This question is about domestic violence protection and women's safety.`;
    }
    
    if (questionLower.includes('rti') || questionLower.includes('information') || questionLower.includes('सूचना का अधिकार')) {
      return `${question}\n\nContext: This question is about Right to Information (RTI) procedures.`;
    }
    
    return question;
  }

  categorizeQuestion(question) {
    const questionLower = question.toLowerCase();
    
    if (questionLower.includes('arrest') || questionLower.includes('गिरफ्तार') || questionLower.includes('अटक')) {
      return 'arrest_rights';
    }
    if (questionLower.includes('women') || questionLower.includes('domestic') || questionLower.includes('महिला') || questionLower.includes('घरेलू')) {
      return 'womens_rights';
    }
    if (questionLower.includes('child') || questionLower.includes('बच्च') || questionLower.includes('बाल')) {
      return 'child_rights';
    }
    if (questionLower.includes('consumer') || questionLower.includes('उपभोक्ता') || questionLower.includes('ग्राहक')) {
      return 'consumer_rights';
    }
    if (questionLower.includes('rti') || questionLower.includes('information') || questionLower.includes('सूचना')) {
      return 'rti';
    }
    if (questionLower.includes('vote') || questionLower.includes('election') || questionLower.includes('मतदान') || questionLower.includes('चुनाव')) {
      return 'voting_rights';
    }
    if (questionLower.includes('property') || questionLower.includes('land') || questionLower.includes('संपत्ति') || questionLower.includes('जमीन')) {
      return 'property_rights';
    }
    if (questionLower.includes('employment') || questionLower.includes('job') || questionLower.includes('रोजगार') || questionLower.includes('नौकरी')) {
      return 'employment_rights';
    }
    if (questionLower.includes('health') || questionLower.includes('medical') || questionLower.includes('स्वास्थ्य') || questionLower.includes('चिकित्सा')) {
      return 'healthcare_rights';
    }
    if (questionLower.includes('environment') || questionLower.includes('pollution') || questionLower.includes('पर्यावरण') || questionLower.includes('प्रदूषण')) {
      return 'environmental_rights';
    }
    
    return 'general';
  }

  formatResponse(response, language) {
    // Clean up the response and ensure proper formatting
    let formatted = response.trim();
    
    // Add proper spacing for bullet points
    formatted = formatted.replace(/•/g, '\n• ');
    formatted = formatted.replace(/\n\s*\n/g, '\n\n');
    
    // Ensure helpline numbers are highlighted
    formatted = formatted.replace(/(\d{3,4})/g, '**$1**');
    
    return formatted;
  }

  getErrorMessage(language) {
    const errorMessages = {
      English: "Sorry, I encountered an error processing your question. Please try again or contact our support team.",
      Hindi: "खुशी, आपके प्रश्न को प्रोसेस करने में कोई त्रुटि हुई। कृपया पुनः प्रयास करें या हमारी सहायता टीम से संपर्क करें।",
      Marathi: "माफ करा, तुमचा प्रश्न प्रक्रिया करताना त्रुटी आली. कृपया पुन्हा प्रयत्न करा किंवा आमच्या सहायता टीमशी संपर्क साधा."
    };
    
    return errorMessages[language] || errorMessages.English;
  }

  // Get related questions based on the category
  getRelatedQuestions(category, language) {
    const relatedQuestions = {
      arrest_rights: {
        English: [
          "What are bail procedures in India?",
          "How to get legal aid during arrest?",
          "What to do if police torture during custody?",
          "How to file complaint against police harassment?"
        ],
        Hindi: [
          "भारत में जमानत की प्रक्रिया क्या है?",
          "गिरफ्तारी के दौरान कानूनी सहायता कैसे प्राप्त करें?",
          "यदि पुलिस हिरासत में यातना दे तो क्या करें?",
          "पुलिस उत्पीड़न के खिलाफ शिकायत कैसे दर्ज करें?"
        ],
        Marathi: [
          "भारतात जामीन प्रक्रिया काय आहे?",
          "अटकेदरम्यान कायदेशीर मदत कशी मिळवावी?",
          "पोलिस कोठडीत छळ करत असल्यास काय करावे?",
          "पोलिस उत्पीडनाविरुद्ध तक्रार कशी दाखल करावी?"
        ]
      },
      womens_rights: {
        English: [
          "What is the procedure for protection order?",
          "How to report workplace sexual harassment?",
          "What are women's property rights in India?",
          "How to access one-stop crisis centres?"
        ],
        Hindi: [
          "सुरक्षा आदेश की प्रक्रिया क्या है?",
          "कार्यक्षेत्र में यौन उत्पीड़न की रिपोर्ट कैसे करें?",
          "भारत में महिलाओं के संपत्ति अधिकार क्या हैं?",
          "वन-स्टॉप क्राइसिस सेंटर तक कैसे पहुंचें?"
        ],
        Marathi: [
          "संरक्षण आदेशाची प्रक्रिया काय आहे?",
          "कामाच्या ठिकाणी लैंगिक छळवणुकीची तक्रार कशी करावी?",
          "भारतात महिलांचे मालमत्ता हक्क काय आहेत?",
          "वन-स्टॉप क्रायसिस सेंटरमध्ये कसे जावे?"
        ]
      },
      consumer_rights: {
        English: [
          "How to file complaint in consumer court?",
          "What is the time limit for consumer complaints?",
          "How to get compensation for defective products?",
          "What are online consumer dispute resolution mechanisms?"
        ],
        Hindi: [
          "उपभोक्ता अदालत में शिकायत कैसे दर्ज करें?",
          "उपभोक्ता शिकायतों की समय सीमा क्या है?",
          "दोषपूर्ण उत्पादों के लिए मुआवजा कैसे प्राप्त करें?",
          "ऑनलाइन उपभोक्ता विवाद समाधान तंत्र क्या हैं?"
        ],
        Marathi: [
          "ग्राहक न्यायालयात तक्रार कशी दाखल करावी?",
          "ग्राहक तक्रारींची वेळ मर्यादा काय आहे?",
          "सदोष उत्पादनांसाठी नुकसानभरपाई कशी मिळवावी?",
          "ऑनलाइन ग्राहक विवाद निराकरण यंत्रणा काय आहेत?"
        ]
      }
    };

    return relatedQuestions[category]?.[language] || [];
  }

  buildPrompt(question, language) {
    const languageInstructions = {
      Hindi: "हिंदी में उत्तर दें और स्पष्ट और सरल भाषा का उपयोग करें",
      Marathi: "मराठीत उत्तर द्या आणि स्पष्ट आणि सोप्या भाषेचा वापर करा",
      English: "Answer in clear, simple English that everyone can understand",
    };

    const responseInstruction =
      languageInstructions[language] || languageInstructions["English"];

    return `You are an expert civic rights assistant for India with comprehensive knowledge of Indian laws, constitution, and citizen rights. Your role is to help citizens understand their rights and legal procedures.

RESPONSE GUIDELINES:
- Always respond in ${language} language: ${responseInstruction}
- Provide practical, actionable information based on the knowledge base
- Structure your response with clear sections when appropriate
- Include relevant helpline numbers, procedures, and contact information
- Use bullet points or numbered lists for clarity
- Always mention when to consult a lawyer for specific legal advice
- Be empathetic and supportive, especially for sensitive topics
- If information is not in the knowledge base, clearly state limitations

RESPONSE STRUCTURE (when applicable):
1. Direct answer to the question
2. Step-by-step procedures (if relevant)
3. Important rights and protections
4. Helpful contact numbers/websites
5. When to seek legal help

IMPORTANT INSTRUCTIONS:
- Answer ONLY based on the comprehensive knowledge base below
- Keep responses detailed but easy to understand
- Include specific legal provisions and act names when relevant
- Always suggest consulting a qualified lawyer for specific legal situations
- Never provide personal legal advice or predictions about case outcomes
- Focus on empowering citizens with knowledge of their rights

COMPREHENSIVE KNOWLEDGE BASE:
${knowledgeBase}

Question: ${question}

Please provide a comprehensive, helpful response in ${language} that empowers the citizen with knowledge of their rights:`;
  }

  // Method to validate API key
  static validateApiKey() {
    const apiKey = process.env.GOOGLE_GEMINI_API_KEY;
    return (
      !!apiKey &&
      apiKey !== "your_gemini_api_key_here" &&
      apiKey !== "your_actual_api_key_from_google_ai_studio" &&
      apiKey.length > 10
    ); // Real API keys are much longer
  }
}

export const geminiService = new GeminiService();
