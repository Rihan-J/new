const express = require('express');
const fs = require('fs');
const config = require('./config');
const webhookRoute = require('./routes/webhook');

const app = express();

// Middleware to parse JSON bodies
app.use(express.json());

// Health check endpoint
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok' });
});

// Serve the QR Code to the User when they navigate to the URL
app.get('/', (req, res) => {
    try {
        if (fs.existsSync('qr.txt')) {
            const qr = fs.readFileSync('qr.txt', 'utf8');
            res.send(`
              <html>
                <body style="display:flex;flex-direction:column;align-items:center;justify-content:center;height:100vh;font-family:sans-serif;background-color:#111;color:white;">
                  <h1>Scan to Connect WhatsApp Bot</h1>
                  <img src="${qr}" style="border: 10px solid white; border-radius: 10px;" />
                  <p>Open WhatsApp > Settings > Linked Devices > Link a Device</p>
                </body>
              </html>
            `);
        } else {
            res.send("QR Code is not ready yet, or you are already authenticated! Refresh in a few seconds.");
        }
    } catch (e) {
        res.send("QR Code error: " + e.message);
    }
});

// Webhook endpoint
app.use('/webhook', webhookRoute);

// Start the server
app.listen(config.port, () => {
  console.log(`WhatsApp AI Chatbot backend listening at http://localhost:${config.port}`);
  console.log('Health check: http://localhost:' + config.port + '/health');
});
