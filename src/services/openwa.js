const axios = require('axios');
const config = require('../config');

/**
 * Send a message via OpenWA emulator
 * @param {string} to WhatsApp ID (e.g. 1234567890@c.us)
 * @param {string} content The message text to send
 */
async function sendMessage(to, content) {
  try {
    const url = `${config.openwaUrl}/api/sendText`;
    const payload = {
      sessionId: config.openwaSessionId,
      to: to,
      text: content
    };

    const headers = { 'Content-Type': 'application/json' };
    const response = await axios.post(url, payload, { headers });
    return response.data;
  } catch (error) {
    console.error("OpenWA Send Message Error:", error.message);
    throw error;
  }
}

module.exports = {
  sendMessage
};
