const express = require('express');
const router = express.Router();
const groqService = require('../services/groq');
const openwaService = require('../services/openwa');
const config = require('../config');

// POST /webhook to receive messages from OpenWA
router.post('/', async (req, res) => {
  // Always respond immediately to OpenWA to prevent timeouts
  res.status(200).send('OK');

  try {
    const event = req.body;

    // Check if webhook verification is needed (simple check for MVP)
    if (config.webhookSecret) {
      // In a real app, verify HMAC signature. For MVP, simple auth if provided in headers/body.
    }

    // Process only if it's a message event and not from the bot itself
    if (event && event.event === 'message.received' && event.data) {
      const message = event.data;

      // Ensure it is a text message from a user
      if (message.type === 'chat' && !message.fromMe) {
        const sender = message.from; // e.g. 1234567890@c.us
        const text = message.body;

        console.log(`Received message from ${sender}: ${text}`);

        // Get AI response
        const aiResponse = await groqService.generateResponse(text);

        // Send back to the user
        await openwaService.sendMessage(sender, aiResponse);
        console.log(`Sent AI reply to ${sender}`);
      }
    }
  } catch (error) {
    console.error("Webhook processing error:", error);
    // Note: Since we already sent 200 OK, this won't crash the sender's webhook flow
  }
});

module.exports = router;
