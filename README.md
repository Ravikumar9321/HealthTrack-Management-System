# 🏥 HealthTrack Management System (HTMS)

### Java Full-Stack Healthcare Management Application with AI Assistant

## 📖 Overview

HealthTrack Management System (HTMS) is a full-stack healthcare management application designed to simplify hospital operations, patient management, and appointment scheduling.

The application is developed using **Java 21, Spring Boot, React.js, and PostgreSQL**, with Spring Security and JWT-based authentication.

HTMS also features an **AI-powered application assistant** built using Ollama and Llama 3.2. The assistant helps users understand application features, appointment workflows, and available services through natural-language conversations.

The project demonstrates full-stack development, REST API integration, authentication, database management, AI integration, and deployment.

---

## 🛠️ Tech Stack

### Backend
- Java 21
- Spring Boot 3.3.4
- Spring MVC
- Spring Security (JWT)
- Hibernate / JPA
- RESTful APIs
- Swagger / OpenAPI

### Frontend
- React.js
- JavaScript (ES6+)
- HTML5
- CSS3
- React Hooks
- React Router

### Database
- PostgreSQL
- Spring Data JPA

### AI Integration
- Ollama
- Llama 3.2
- Java HttpClient
- Jackson ObjectMapper
- Knowledge-based prompting
- Conversation history

### Testing
- JUnit 5
- Mockito

### Development Tools
- Eclipse IDE
- Visual Studio Code
- Git & GitHub
- Maven
- Postman
- GitHub Copilot

### Deployment
- Docker
- Render (Backend)
- Vercel (Frontend)
- PostgreSQL (Render Cloud Database)

---

## ✨ Key Features

### 🔐 Authentication and Authorization

- JWT-based authentication
- Role-based authorization
- Admin, Doctor, and Patient roles
- Secure REST API access

### 👨‍⚕️ Doctor Management

- Doctor registration
- Doctor dashboard
- Specialization management
- Schedule management
- Appointment-related workflows

### 🧑‍⚕️ Patient Management

- Patient registration
- Patient dashboard
- Patient information management
- Appointment scheduling
- Digital prescription management

### 📅 Appointment Management

- Appointment scheduling
- Doctor and patient appointment workflows
- Appointment information management

### 💳 Billing Management

- Healthcare billing workflows
- Billing information management

### 📚 API Documentation

- Swagger / OpenAPI integration
- REST API documentation
- API testing through Postman

---

# 🤖 AI-Powered HTMS Assistant

## Overview

HTMS includes an AI-powered chatbot integrated into the React frontend.

The chatbot uses **Ollama with the Llama 3.2 language model** to answer questions about the application's features and workflows.

The AI model runs locally and communicates with the Spring Boot backend through Ollama's REST API.

### AI Assistant Features

- Natural-language question answering
- HTMS-specific application guidance
- Appointment-related assistance
- Role and dashboard explanations
- Conversation history for follow-up questions
- Clear Chat functionality
- Loading indicators
- Error handling
- Responsive floating chatbot interface

### Example Questions

Users can ask:

1. What is HTMS?
2. What features are available for patients?
3. How does appointment scheduling work?
4. What is the purpose of the doctor dashboard?
5. Does HTMS support inventory management?
6. Explain the first feature you mentioned.

### AI Architecture

```text
React.js Frontend
        |
        v
AI Chatbot Component
        |
        v
Spring Boot REST API
POST /api/ai/chat
        |
        v
AiAssistantController
        |
        v
AiAssistantService
        |
        +---- HTMS Knowledge File
        |
        v
Ollama REST API
http://localhost:11434/api/chat
        |
        v
Llama 3.2
        |
        v
AI-Generated Response
        |
        v
React Chatbot Interface
```

### Knowledge-Based Responses

The assistant uses application information stored in:

```text
healthtrack-backend/src/main/resources/htms-knowledge.txt
```

This file contains verified information about:

- HTMS overview
- Application technologies
- User roles
- Available features
- Application limitations

The knowledge file is included in the AI model's instructions to improve response relevance.

The assistant is instructed not to invent unsupported features or provide medical diagnoses and treatment recommendations.

**Note:** AI-generated responses may still contain inaccuracies.

---

# 🚀 Getting Started

## Prerequisites

Install the following:

- Java 21
- Maven
- Node.js and npm
- PostgreSQL
- Eclipse IDE or another Java IDE
- Ollama

---

## 1. Clone the Repository

```bash
git clone https://github.com/Ravikumar9321/HealthTrack-Management-System.git
```

Navigate to the project:

```bash
cd HealthTrack-Management-System
```

---

## 2. Backend Setup

Open Eclipse IDE.

1. Select File → Import.
2. Choose Existing Maven Projects.
3. Select the `healthtrack-backend` directory.
4. Complete the import.
5. Configure PostgreSQL database credentials.
6. Configure the application's required environment variables.
7. Run the Spring Boot application.

Alternatively, use Maven:

```bash
cd healthtrack-backend
mvn spring-boot:run
```

Backend URL:

```text
http://localhost:8081
```

### Database Configuration

Configure PostgreSQL using the application's existing configuration.

Example:

```properties
spring.datasource.url=${DB_URL}
spring.datasource.username=${DB_USERNAME}
spring.datasource.password=${DB_PASSWORD}
```

Set the corresponding environment variables before starting the application.

Do not commit database credentials or JWT secrets to GitHub.

---

## 3. Frontend Setup

Navigate to the frontend directory:

```bash
cd healthtrack-frontend
```

Install dependencies:

```bash
npm install
```

Start the React application:

```bash
npm start
```

Frontend URL:

```text
http://localhost:3000
```

---

# 🤖 Running the AI Assistant Locally

## Step 1: Install Ollama

Download Ollama from:

https://ollama.com/download

Install the appropriate version for your operating system.

## Step 2: Download Llama 3.2

Open a terminal and run:

```bash
ollama pull llama3.2
```

## Step 3: Test the Model

```bash
ollama run llama3.2
```

Enter a sample question:

```text
What is a hospital management system?
```

## Step 4: Start the Local Ollama Service

Ensure Ollama is running and accessible at:

```text
http://localhost:11434
```

## Step 5: Start Spring Boot

Run the HTMS backend on:

```text
http://localhost:8081
```

## Step 6: Start React

Open:

```text
http://localhost:3000/register
```

Click the floating **AI Assistant** button.

Ask a question about HTMS.

The chatbot sends the question to Spring Boot, which communicates with the locally running Llama 3.2 model.

---

# 📡 AI REST API

### Endpoint

```http
POST /api/ai/chat
```

### Request

```json
{
  "question": "What features are available for patients?",
  "history": []
}
```

### Example Response

```json
{
  "answer": "HTMS supports appointment scheduling and digital prescription management."
}
```

### Conversation History

The chatbot sends previous messages to support follow-up questions.

Example:

```json
{
  "question": "Explain the first feature.",
  "history": [
    {
      "role": "user",
      "content": "What features are available for patients?"
    },
    {
      "role": "assistant",
      "content": "Appointment scheduling and digital prescriptions."
    }
  ]
}
```

The backend forwards the conversation context to Ollama.

The current implementation maintains conversation history in React component state.

Conversation history is not permanently stored in PostgreSQL.

---

# 🔒 Security Considerations

- JWT-based authentication for protected application resources
- Role-based authorization
- Input validation
- Restricted AI application guidance
- Local Ollama integration
- Environment-based configuration for sensitive credentials

The AI assistant is intended for application support, not medical diagnosis or treatment.

Before public deployment, additional protections such as rate limiting, request-size restrictions, and access controls should be reviewed.

---

# 🌐 Deployment

### Frontend

Vercel:

https://health-track-management-system.vercel.app

### Backend

Render:

https://htms-wdus.onrender.com

### Important AI Deployment Note

The Ollama integration currently runs locally.

The deployed backend cannot automatically access Ollama running on a developer's personal computer through `localhost:11434`.

A separately hosted AI service or accessible Ollama deployment is required to enable the AI chatbot in the production environment.

Therefore, the deployed application should not be assumed to support the AI chatbot until the AI service has been configured and verified in production.

---

# 🧪 Testing and Validation

The application uses JUnit 5 and Mockito for existing backend testing.

The AI assistant has also been manually verified using:

- Postman API requests
- Local Ollama model execution
- React frontend integration
- Multi-turn conversation testing
- Error handling checks

Dedicated automated tests for the AI assistant are not currently included.

---

# 🤖 AI-Assisted Development

GitHub Copilot and other AI development assistance were used during development for:

- Code suggestions
- Debugging assistance
- Code review
- Documentation improvements
- AI integration guidance

Generated suggestions were reviewed and adapted to the project's requirements.

The application uses Ollama and Llama 3.2 as its locally hosted AI inference solution.

---

# 📈 Future Enhancements

- Improved knowledge retrieval using RAG
- Persistent conversation history
- AI response evaluation
- Improved chatbot accessibility
- Rate limiting and monitoring
- Production AI deployment
- Enhanced role-specific application guidance

---

# 👨‍💻 Developer

**Ravikumar M**

B.E. Computer Science and Engineering | 2025

Java Full-Stack Developer

### Technical Skills

Java | Spring Boot | React.js | PostgreSQL | Hibernate/JPA | Spring Security | JWT | Docker | REST APIs

### GitHub

https://github.com/Ravikumar9321

---

## ⭐ Project Summary

HealthTrack demonstrates the development of a full-stack healthcare application using Java, Spring Boot, React.js, and PostgreSQL.

The integration of a locally hosted AI assistant adds natural-language application support and conversation-aware interactions while maintaining the existing Spring Boot architecture.