import {
  GoogleGenerativeAI,
  HarmCategory,
  HarmBlockThreshold,
} from "@google/generative-ai";

// 🚀 FIX: Updated to a current, stable model identifier
// 'gemini-2.5-flash' is the recommended model for fast, general-purpose tasks.
const MODEL_NAME = "gemini-2.5-flash";

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

async function runChat(prompt) {
  try {
    // 1. Initialize the AI client
    const genAI = new GoogleGenerativeAI(API_KEY);
    
    // 2. Get the model instance using the corrected MODEL_NAME
    const model = genAI.getGenerativeModel({ model: MODEL_NAME });

    // 3. Define generation configuration
    const generationConfig = {
      temperature: 0.9,
      topK: 1,
      topP: 1,
      maxOutputTokens: 2048,
    };

    // 4. Define safety settings
    const safetySettings = [
      {
        category: HarmCategory.HARM_CATEGORY_HARASSMENT,
        threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
      },
      {
        category: HarmCategory.HARM_CATEGORY_HATE_SPEECH,
        threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
      },
      {
        category: HarmCategory.HARM_CATEGORY_SEXUALLY_EXPLICIT,
        threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
      },
      {
        category: HarmCategory.HARM_CATEGORY_DANGEROUS_CONTENT,
        threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
      },
    ];

    // 5. Start chat session
    const chat = model.startChat({
      generationConfig,
      safetySettings,
      history: [],
    });

    // 6. Send message and get response
    const result = await chat.sendMessage(prompt);
    const response = result.response;
    return response.text();
  } catch (error) {
    console.error("Error in runChat:", error);
    // You might want to return the error message for better debugging on the client
    return "Something went wrong while connecting to Gemini.";
  }
}

export default runChat;