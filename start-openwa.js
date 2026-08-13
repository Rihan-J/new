const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode');
const fs = require('fs');
const axios = require('axios');
const config = require('./src/config');
const express = require('express');

console.log("Starting WhatsApp Web Client...");

const app = express();
app.use(express.json());

// Emulate OpenWA REST API
app.post('/api/sendText', async (req, res) => {
    try {
        const { to, text } = req.body;
        await client.sendMessage(to, text);
        res.json({ success: true });
    } catch (e) {
        res.status(500).json({ success: false, error: e.message });
    }
});
app.listen(2785, () => console.log('Emulator REST API running on port 2785'));


const client = new Client({
    authStrategy: new LocalAuth(),
    puppeteer: {
        headless: true,
        executablePath: process.env.PUPPETEER_EXECUTABLE_PATH || null,
        args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage']
    }
});

client.on('qr', async (qr) => {
    console.log("QR Code received! Generating image...");
    try {
        const url = await qrcode.toDataURL(qr);
        fs.writeFileSync('qr.txt', url);
        console.log("QR Code saved to qr.txt as Data URI!");
    } catch (err) {
        console.error("Failed to generate QR image", err);
    }
});

client.on('ready', () => {
    console.log('✅ Client is ready!');
});

client.on('message', async msg => {
    try {
        await axios.post(`http://localhost:${config.port}/webhook`, {
            event: 'message.received',
            data: {
                from: msg.from,
                body: msg.body,
                type: 'chat',
                fromMe: msg.fromMe
            }
        });
    } catch (e) {
        console.error("Failed to forward to webhook", e.message);
    }
});

client.initialize();
