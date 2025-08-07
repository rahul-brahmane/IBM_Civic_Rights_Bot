// Test script for language detection
import { detectLanguage } from "./src/lib/utils.js";

const testQuestions = [
  // English questions
  "What are my rights during arrest?",
  "How do I file an RTI application?",
  "Can police search my house without warrant?",

  // Hindi questions
  "गिरफ्तारी के दौरान मेरे क्या अधिकार हैं?",
  "RTI आवेदन कैसे दाखिल करें?",
  "क्या पुलिस बिना वारंट के मेरे घर की तलाशी ले सकती है?",

  // Marathi questions
  "अटकेदरम्यान माझे काय हक्क आहेत?",
  "RTI अर्ज कसा दाखल करावा?",
  "पोलिस वॉरंटशिवाय माझ्या घराचा शोध घेऊ शकतात का?",
];

console.log("Language Detection Test Results:");
console.log("================================");

testQuestions.forEach((question, index) => {
  const detectedLang = detectLanguage(question);
  console.log(`${index + 1}. "${question}"`);
  console.log(`   Detected: ${detectedLang}`);
  console.log("");
});
