const Groq = require('groq-sdk');
const config = require('../config');

// Initialize Groq client
const groq = new Groq({
  apiKey: config.groqApiKey
});

/**
 * Generate a response from Groq based on user message.
 * @param {string} userMessage The message received from the user
 * @returns {Promise<string>} The AI response
 */
async function generateResponse(userMessage) {
  try {
    const chatCompletion = await groq.chat.completions.create({
      messages: [
        {
          role: 'system',
          content: 'You are a helpful and clear general-purpose AI assistant on WhatsApp. Answer concisely and clearly. Keep formatting suitable for WhatsApp.'
        },
        {
          role: 'user',
          content: userMessage
        }
      ],
      model: 'openai/gpt-oss-120b', // User specified model
    });

    return chatCompletion.choices[0]?.message?.content || "Sorry, I couldn't generate a response.";
  } catch (error) {
    console.error("Groq API Error:", error.message);
    throw error;
  }
}

module.exports = {
  generateResponse
};
