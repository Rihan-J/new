# WhatsApp AI Chatbot — MVP Product Requirements Document

## 1. Product Overview

Build a simple AI chatbot that works through WhatsApp.

The user sends a message to a connected WhatsApp number. The system receives the message through OpenWA, sends the user's actual message to the Groq API, receives the AI-generated answer, and sends that answer back to the user through WhatsApp.

### Core Flow

```text
WhatsApp User
      ↓
    OpenWA
      ↓
Node.js Backend
      ↓
    Groq API
      ↓
  AI Response
      ↓
    OpenWA
      ↓
WhatsApp User
```

OpenWA provides the required WhatsApp session, REST API, webhook, and messaging functionality.

---

## 2. Goal

Create a working proof-of-concept where a person can send **any normal question or request** through WhatsApp and receive an AI-generated response automatically.

Examples:

* General questions
* Programming questions
* Educational questions
* Writing requests
* Explanations
* Mathematics
* General conversation
* Technical questions

The chatbot should not be restricted to a real-estate use case or any specific business domain.

---

## 3. Target User

Any WhatsApp user who sends a message to the connected WhatsApp number.

There is no separate user registration or login system for the MVP.

---

## 4. Core User Experience

### User

The user sends:

> Explain recursion in simple words.

### System

```text
WhatsApp
   ↓
OpenWA
   ↓
Webhook
   ↓
Backend
   ↓
Groq
   ↓
Response
   ↓
OpenWA
   ↓
WhatsApp
```

### User receives

A natural AI-generated explanation.

The response must come from the actual Groq API response rather than hardcoded answers.

---

# 5. Functional Requirements

## FR-01 — WhatsApp Connection

The application must connect to a WhatsApp account through OpenWA.

The developer must be able to:

1. Create an OpenWA session.
2. Start the session.
3. Obtain the QR code.
4. Scan the QR code with WhatsApp.
5. Confirm that the WhatsApp session is connected.

OpenWA documents session creation, starting, and QR retrieval.

---

## FR-02 — Receive WhatsApp Messages

The backend must receive incoming WhatsApp messages through an OpenWA webhook.

The system should process incoming text messages.

OpenWA supports the `message.received` webhook event.

---

## FR-03 — Send Message to Groq

When a user sends a message:

1. Extract the actual message text.
2. Send that text to Groq.
3. Wait for the AI response.
4. Extract the generated response.

No hardcoded questions or answers should be used.

---

## FR-04 — AI Response

The AI should behave as a general-purpose assistant.

It should be capable of responding to whatever the user asks, within the capabilities and knowledge of the selected Groq model.

The system prompt should instruct the AI to:

* Answer clearly.
* Be helpful.
* Follow the user's request.
* Avoid intentionally fabricating information.
* Say when it does not have enough information.
* Keep responses reasonably suitable for WhatsApp.

---

## FR-05 — Send AI Response to WhatsApp

After receiving the response from Groq, the backend must send it to the same WhatsApp user through OpenWA.

OpenWA provides REST messaging endpoints for sending messages.

---

## FR-06 — Conversation Context

For MVP, the system should support a simple conversation context where practical.

If the user sends:

> What is Python?

and then:

> Who created it?

the AI should be able to understand the second question in context if conversation history is enabled.

Conversation history must contain only actual messages received/sent by the system.

No fabricated conversation history should be inserted.

---

## FR-07 — Error Handling

The application must gracefully handle:

* Groq API errors
* OpenWA API errors
* Invalid webhook requests
* Missing message content
* WhatsApp session disconnection
* Network failures
* Invalid configuration

The backend must not crash because of a single failed message.

---

# 6. Configuration

All credentials must be supplied through environment variables.

Required configuration:

```text
GROQ_API_KEY
OPENWA_URL
OPENWA_API_KEY
OPENWA_SESSION_ID
WEBHOOK_SECRET
```

Actual values must be supplied by the developer.

The application must never contain:

* Fake API keys
* Hardcoded credentials
* Fake WhatsApp numbers
* Fake AI responses
* Dummy conversation data

---

# 7. Security

## API Keys

API keys must never be exposed in frontend code, Git repositories, logs, or WhatsApp messages.

Use `.env` locally and ensure `.env` is included in `.gitignore`.

## Webhook Verification

If OpenWA webhook signing is configured, the backend should verify the webhook signature/secret before processing messages.

OpenWA supports HMAC-secured webhooks.

## WhatsApp Account

Use a dedicated WhatsApp number for testing.

OpenWA is an unofficial WhatsApp gateway and its documentation explicitly warns of a non-zero risk of account restriction or ban.

---

# 8. Technology Stack

### WhatsApp

OpenWA

### Backend

Node.js

### API Framework

Express.js

### AI

Groq API

### Language

JavaScript or TypeScript

### Database

Not required for the basic MVP.

If conversation persistence is implemented, use a real database or appropriate persistent storage rather than fabricated data.

---

# 9. Suggested Project Structure

```text
whatsapp-ai/
│
├── src/
│   ├── server.js
│   ├── routes/
│   │   └── webhook.js
│   ├── services/
│   │   ├── groq.js
│   │   └── openwa.js
│   └── config.js
│
├── .env
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

The implementation agent may simplify this structure if it can maintain clean separation between webhook handling, Groq integration, and OpenWA integration.

---

# 10. API Flow

### Incoming Message

```text
POST /webhook
```

OpenWA sends the incoming WhatsApp event to the backend.

### Backend Processing

```text
Receive event
      ↓
Validate event
      ↓
Extract sender
      ↓
Extract message
      ↓
Send message to Groq
      ↓
Receive AI response
      ↓
Send response through OpenWA
```

---

# 11. MVP UI

No separate frontend is required.

The only interface for the MVP is WhatsApp.

A simple backend health endpoint may be included:

```text
GET /health
```

Expected behavior:

```text
Application is running
```

The OpenWA dashboard can be used to manage and monitor the WhatsApp session. OpenWA includes a web dashboard and API documentation.

---

# 12. Local Development

The first version should run locally.

OpenWA's documentation provides Docker-based development deployment:

```text
git clone https://github.com/rmyndharis/OpenWA.git
cd OpenWA
docker compose -f docker-compose.dev.yml up -d
```

The documented development dashboard/API runs on port `2785`.

The Node.js AI backend can run separately and communicate with OpenWA through its API.

---

# 13. Out of Scope

The MVP must **not** include:

* Real-estate functionality
* Property database
* CRM
* Admin dashboard
* User registration
* Payment processing
* Lead management
* Property search
* Agent management
* Bulk messaging
* Contact scraping
* Spam functionality
* Marketing campaigns
* Analytics dashboard
* Complex frontend
* Multi-company architecture

The goal is only:

**WhatsApp + OpenWA + Groq + automatic AI replies.**

---

# 14. Future Possibilities

Once the basic chatbot works, the system can later be extended with:

```text
WhatsApp
    ↓
AI Assistant
    ↓
┌───────────────┐
│ Tools         │
│               │
│ Database      │
│ Web Search    │
│ CRM           │
│ Real Estate   │
│ APIs          │
└───────────────┘
```

Possible future capabilities include:

* AI-powered customer support
* Real-estate property search
* CRM integration
* Appointment booking
* Lead collection
* Document processing
* Business-specific knowledge
* Database queries
* AI agents
* Multiple WhatsApp accounts

These are **not part of the MVP**.

---

# 15. Cost Objective

The initial demo should use free/local resources wherever available.

The intended development architecture is:

```text
Developer PC
├── OpenWA
├── Node.js Backend
└── Groq API
        ↓
    WhatsApp
```

No VPS or paid hosting is required for the initial local proof-of-concept.

Production hosting is a separate phase.

---

# 16. Definition of Done

The MVP is complete when all of the following work with real services:

* OpenWA starts successfully.
* WhatsApp QR authentication works.
* WhatsApp session becomes connected.
* Backend starts successfully.
* OpenWA webhook reaches the backend.
* A real WhatsApp message is received.
* The real message is sent to Groq.
* Groq returns an actual AI response.
* The response is sent through OpenWA.
* The same WhatsApp user receives the response.
* Multiple different questions can be answered.
* API credentials are stored securely.
* Errors do not crash the application.
* README contains complete setup instructions.

### Final MVP

**Send anything on WhatsApp → AI understands it → AI answers → WhatsApp receives the answer.**
