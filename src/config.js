require('dotenv').config();

module.exports = {
  groqApiKey: process.env.GROQ_API_KEY,
  openwaUrl: process.env.OPENWA_URL || 'http://localhost:2785',
  openwaApiKey: process.env.OPENWA_API_KEY,
  openwaSessionId: process.env.OPENWA_SESSION_ID || 'default',
  webhookSecret: process.env.WEBHOOK_SECRET,
  port: process.env.PORT || 3000,
};
