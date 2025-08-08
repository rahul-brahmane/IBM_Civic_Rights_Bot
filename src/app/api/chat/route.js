import { NextResponse } from "next/server";
import { GeminiService } from "@/lib/gemini";
import { validateQuestion, analytics, detectLanguage } from "@/lib/utils";

// Initialize Gemini service
const geminiService = new GeminiService();

// Fallback responses when API key is not configured
const getFallbackResponse = (question, language) => {
  const responses = {
    English: {
      arrest:
        "If you are arrested, you have the right to remain silent, the right to legal representation, and the right to be informed of the charges against you. You must be produced before a magistrate within 24 hours. For specific legal advice, please consult a lawyer.",
      rti: "You can file an RTI application to any public authority for information. The application fee is usually Rs. 10, and you should receive a response within 30 days. Visit rtionline.gov.in for online applications.",
      fir: "You can file an FIR at any police station for cognizable offenses. The police cannot refuse to register an FIR for cognizable offenses. You have the right to receive a free copy of the FIR.",
      voting:
        "To vote, you need to be 18+ years old and registered. You can use your Voter ID card or other valid ID proofs. Voting is your fundamental right and civic duty.",
      default:
        "I can help you with questions about civic rights in India including arrest procedures, RTI applications, filing FIR, voting rights, and more. For specific legal advice, please consult a qualified lawyer.",
    },
    Hindi: {
      arrest:
        "यदि आपको गिरफ्तार किया जाता है, तो आपको चुप रहने का अधिकार, कानूनी प्रतिनिधित्व का अधिकार, और आप पर लगाए गए आरोपों की जानकारी का अधिकार है। आपको 24 घंटे के भीतर मजिस्ट्रेट के सामने पेश किया जाना चाहिए।",
      rti: "आप किसी भी सार्वजनिक प्राधिकरण से जानकारी के लिए RTI आवेदन दाखिल कर सकते हैं। आवेदन शुल्क आमतौर पर 10 रुपये है, और आपको 30 दिनों के भीतर जवाब मिलना चाहिए।",
      fir: "आप संज्ञेय अपराधों के लिए किसी भी पुलिस स्टेशन में FIR दर्ज करा सकते हैं। पुलिस संज्ञेय अपराधों के लिए FIR दर्ज करने से मना नहीं कर सकती।",
      voting:
        "वोट देने के लिए आपकी उम्र 18+ साल होनी चाहिए और आप पंजीकृत होना चाहिए। आप अपना मतदाता पहचान पत्र या अन्य वैध ID प्रूफ का उपयोग कर सकते हैं।",
      default:
        "मैं भारत में नागरिक अधिकारों के बारे में प्रश्नों में आपकी सहायता कर सकता हूं जिसमें गिरफ्तारी की प्रक्रिया, RTI आवेदन, FIR दाखिल करना, मतदान अधिकार आदि शामिल हैं।",
    },
    Marathi: {
      arrest:
        "जर तुम्हाला अटक केली तर तुम्हाला गप्प राहण्याचा अधिकार, कायदेशीर प्रतिनिधित्वाचा अधिकार आणि तुमच्यावरील आरोपांची माहिती मिळण्याचा अधिकार आहे। 24 तासांच्या आत तुम्हाला दंडाधिकाऱ्यासमोर हजर करावे लागेल.",
      rti: "तुम्ही कोणत्याही सार्वजनिक प्राधिकरणाकडून माहितीसाठी RTI अर्ज दाखल करू शकता. अर्जाची फी साधारणतः 10 रुपये असते आणि 30 दिवसांत उत्तर मिळावे.",
      fir: "तुम्ही दंडनीय गुन्ह्यांसाठी कोणत्याही पोलीस स्टेशनमध्ये FIR दाखल करू शकता. पोलीस दंडनीय गुन्ह्यांसाठी FIR नोंदवण्यास नकार देऊ शकत नाही.",
      voting:
        "मतदान करण्यासाठी तुमचे वय 18+ वर्षे असावे आणि तुम्ही नोंदणीकृत असावे. तुम्ही तुमचे मतदार ओळखपत्र किंवा इतर वैध ID पुरावे वापरू शकता.",
      default:
        "मी भारतातील नागरी हक्कांबद्दलच्या प्रश्नांमध्ये तुमची मदत करू शकतो ज्यामध्ये अटकेची प्रक्रिया, RTI अर्ज, FIR दाखल करणे, मतदानाचे हक्क इत्यादी समाविष्ट आहेत.",
    },
  };

  const langResponses = responses[language] || responses.English;

  // Simple keyword matching for common topics
  const questionLower = question.toLowerCase();
  if (
    questionLower.includes("arrest") ||
    questionLower.includes("गिरफ्तार") ||
    questionLower.includes("अटक")
  ) {
    return langResponses.arrest;
  }
  if (questionLower.includes("rti") || questionLower.includes("information")) {
    return langResponses.rti;
  }
  if (questionLower.includes("fir")) {
    return langResponses.fir;
  }
  if (
    questionLower.includes("vot") ||
    questionLower.includes("मतदान") ||
    questionLower.includes("election")
  ) {
    return langResponses.voting;
  }

  return langResponses.default;
};

export async function POST(request) {
  try {
    // Parse request body
    const { question, language } = await request.json();

    // Validate input
    const validation = validateQuestion(question);
    if (!validation.isValid) {
      return NextResponse.json({ error: validation.error }, { status: 400 });
    }

    // Auto-detect language from the question text
    const detectedLanguage = detectLanguage(validation.question);

    // Use detected language, fallback to provided language, then English
    const supportedLanguages = ["English", "Hindi", "Marathi"];
    const selectedLanguage = supportedLanguages.includes(detectedLanguage)
      ? detectedLanguage
      : supportedLanguages.includes(language)
      ? language
      : "English";

    // Check if API key is configured
    if (!GeminiService.validateApiKey()) {
      // Return a helpful fallback response instead of an error
      const fallbackResponse = getFallbackResponse(
        validation.question,
        selectedLanguage
      );

      return NextResponse.json({
        response: fallbackResponse,
        language: selectedLanguage,
        timestamp: new Date().toISOString(),
        fallback: true,
        notice:
          "This is a demonstration response. To get AI-powered answers, please configure your Google Gemini API key.",
      });
    }

    // Get response from Gemini
    const result = await geminiService.getCivicRightsResponse(
      validation.question,
      selectedLanguage
    );

    if (!result.success) {
      return NextResponse.json(
        {
          error: result.error,
          fallback:
            "For immediate assistance, please contact your local legal aid services.",
        },
        { status: 500 }
      );
    }

    // Get related questions for the category
    const relatedQuestions = geminiService.getRelatedQuestions(
      result.category,
      selectedLanguage
    );

    // Track analytics with enhanced data
    analytics.trackEvent("question_asked", {
      language: selectedLanguage,
      category: result.category,
      questionLength: validation.question.length,
      timestamp: new Date().toISOString(),
    });

    // Return successful response with enhanced data
    return NextResponse.json({
      response: result.response,
      language: selectedLanguage,
      category: result.category,
      relatedQuestions: relatedQuestions,
      timestamp: result.timestamp,
    });
  } catch (error) {
    console.error("Chat API Error:", error);

    return NextResponse.json(
      {
        error: "An unexpected error occurred. Please try again.",
        fallback:
          "For immediate assistance, please contact your local legal aid services.",
      },
      { status: 500 }
    );
  }
}

// Handle unsupported methods
export async function GET() {
  return NextResponse.json(
    { error: "Method not allowed. Use POST to ask questions." },
    { status: 405 }
  );
}

export async function PUT() {
  return NextResponse.json(
    { error: "Method not allowed. Use POST to ask questions." },
    { status: 405 }
  );
}

export async function DELETE() {
  return NextResponse.json(
    { error: "Method not allowed. Use POST to ask questions." },
    { status: 405 }
  );
}
