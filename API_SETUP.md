# 🔑 Google Gemini API Setup Guide

To get AI-powered responses, you'll need to configure your Google Gemini API key. Currently, the application is running in demonstration mode with pre-written fallback responses.

## 📋 Steps to Get Your API Key:

### 1. Visit Google AI Studio

Go to [Google AI Studio](https://makersuite.google.com/app/apikey)

### 2. Sign in with Google Account

Use your Google account to sign in to the platform

### 3. Create API Key

- Click on "Create API Key"
- Choose your project or create a new one
- Copy the generated API key

### 4. Configure Environment Variable

Open your `.env.local` file and replace:

```bash
GOOGLE_GEMINI_API_KEY=your_gemini_api_key_here
```

With your actual API key:

```bash
GOOGLE_GEMINI_API_KEY=your_actual_api_key_from_google
```

### 5. Restart the Application

```bash
npm run dev
```

## 🎯 Current Demo Mode Features:

While in demo mode (without API key), the application still works with:

- ✅ Multilingual fallback responses
- ✅ Keyword-based question matching
- ✅ All UI features (theme toggle, language switch, etc.)
- ✅ Chat history and analytics
- ✅ Admin panel functionality
- ✅ Responsive design

## 🔍 Testing the Application:

You can test these questions in demo mode:

**English:**

- "What are my rights during arrest?"
- "How do I file an RTI application?"
- "What is the procedure to file an FIR?"
- "What documents do I need for voting?"

**Hindi:**

- "गिरफ्तारी के दौरान मेरे क्या अधिकार हैं?"
- "RTI आवेदन कैसे दाखिल करें?"

**Marathi:**

- "अटकेदरम्यान माझे काय हक्क आहेत?"
- "RTI अर्ज कसा दाखल करावा?"

## 💡 Benefits of Adding API Key:

Once you add your Google Gemini API key:

- 🤖 **Advanced AI Responses**: Get intelligent, context-aware answers
- 📚 **Expanded Knowledge**: Access to the full civic rights knowledge base
- 🎯 **Better Accuracy**: More precise answers to specific questions
- 🔄 **Dynamic Responses**: Varied and detailed explanations
- 📈 **Enhanced Learning**: Ability to handle complex legal queries

## 🛡️ Security Notes:

- Never commit your API key to version control
- Keep your `.env.local` file private
- Monitor your API usage in Google Cloud Console
- Set usage limits to prevent unexpected charges

## 📞 Support:

If you encounter issues:

1. Check that your API key is correctly formatted
2. Ensure you have billing enabled in Google Cloud (if required)
3. Verify the API key has the necessary permissions
4. Check the browser console for error messages

---

**The application is fully functional in demo mode!** You can explore all features, test the multilingual support, and see the complete user interface without needing an API key immediately.
