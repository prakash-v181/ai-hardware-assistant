
# AI Hardware Assistant – Windows Edition

An AI-powered hardware analysis assistant that detects system specifications and provides intelligent hardware recommendations using Google Gemini.

The application collects hardware information, converts it into structured data, and uses an AI assistant to explain system capabilities, limitations, and software suitability in simple language.

## Live Demo

- **Frontend:** https://ai-hardware-assistant.vercel.app/
- **Backend API:** https://ai-hardware-assistant-1pb5.onrender.com
- **GitHub Repository:** https://github.com/prakash-v181/ai-hardware-assistant

> **Demo Notice:** The public deployment uses sample hardware information. It does not detect the visitor's actual computer. Real Windows hardware detection is available when running the backend locally on Windows.

## Features

### Hardware Detection

Collects and displays system information:

- CPU name, physical cores, logical processors, and maximum clock speed.
- RAM total, used, and available memory.
- GPU name, driver version, and reported adapter memory.
- Storage device, capacity, media type, bus type, and health status.
- Operating system, architecture, hostname, and system uptime.

### AI Hardware Assistant

- Ask natural-language questions about hardware.
- Receive AI-generated hardware explanations.
- Analyze system performance and limitations.
- Get recommendations for software development and productivity.
- Understand local AI execution versus cloud-based AI APIs.
- Receive hardware-aware answers using Google Gemini.

### AI Recommendations

Provides recommendations for:
- Web development and MERN stack development.
- Software development.
- Power BI and data analysis.
- Cloud-based AI tools.
- Local AI workloads.
- Hardware performance improvements.

### Demo Mode

The application supports two hardware modes:

| Mode | Description |
|---|---|
| Windows | Detects actual hardware on a local Windows computer. |
| Demo | Uses predefined sample hardware specifications for public demonstrations. |

Demo mode clearly identifies sample data and prevents it from being presented as real user hardware.

## Technology Stack

### Frontend
- React.js
- Vite
- JavaScript
- CSS
- React Markdown
- Remark GFM

### Backend
- Node.js
- Express.js
- JavaScript
- PowerShell hardware detection
- Google Gemini API
- @google/genai

### Deployment
- GitHub – Source code management
- Render – Backend hosting
- Vercel – Frontend hosting

## System Architecture

```text
             User
              |
              v
       React Frontend
          (Vercel)
              |
              v
       Express REST API
          (Render)
              |
       Hardware Service
          /        \
         /          \
    Demo Mode    Windows Mode
    Sample Data  PowerShell
         \          /
          \        /
        Structured JSON
              |
              v
        Gemini AI API
              |
              v
       AI Recommendations
        and Chat Response
              |
              v
         React UI
```

**Note:** Windows hardware detection is intended for local Windows execution. The public Render deployment runs in Demo Mode.

## Project Structure

```text
ai-hardware-assistant/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
├── server/
│   ├── src/
│   │   ├── ai/
│   │   │   ├── chat.js
│   │   │   ├── gemini.js
│   │   │   └── recommendations.js
│   │   │
│   │   ├── hardware/
│   │   │   ├── cpu.js
│   │   │   ├── ram.js
│   │   │   ├── gpu.js
│   │   │   ├── storage.js
│   │   │   ├── system.js
│   │   │   ├── demo.js
│   │   │   └── index.js
│   │   │
│   │   ├── app.js
│   │   └── server.js
│   │
│   ├── .env
│   ├── .gitignore
│   └── package.json
│
└── README.md
```

## Installation and Setup

### Prerequisites

Install the following:

- Node.js
- npm
- Git
- Google Gemini API key
- Windows 10 or Windows 11 for local hardware detection

### 1. Clone the repository

```bash
git clone https://github.com/prakash-v181/ai-hardware-assistant.git

cd ai-hardware-assistant
```

### 2. Configure the Backend

```bash
cd server

npm install
```

Create a `.env` file inside the server directory:

```env
PORT=5000
GEMINI_API_KEY=your_gemini_api_key
```

### 3. Start the Backend

For Windows hardware detection:

PowerShell:

```powershell
$env:HARDWARE_MODE = "windows"
npm run dev
```

For sample hardware data:

```powershell
$env:HARDWARE_MODE = "demo"
npm run dev
```

Backend URL:

```text
http://localhost:5000
```

### 4. Configure the Frontend

Open another terminal:

```bash
cd client

npm install
```

Create a `.env` file inside the client directory:

```env
VITE_API_URL=http://localhost:5000
```

### 5. Start the Frontend

```bash
npm run dev
```

Frontend URL:

```text
http://localhost:5173
```

## API Endpoints

Base URL:

```text
http://localhost:5000
```

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/health | Check API health and hardware mode |
| GET | /api/hardware | Retrieve complete hardware information |
| GET | /api/cpu | Retrieve CPU information |
| GET | /api/ram | Retrieve RAM information |
| GET | /api/gpu | Retrieve GPU information |
| GET | /api/storage | Retrieve storage information |
| GET | /api/system | Retrieve system information |
| GET | /api/ai/recommendations | Generate AI hardware recommendations |
| POST | /api/ai/chat | Ask hardware-related questions |

### AI Chat Request Example

```json
{
  "question": "Is my laptop suitable for MERN stack development?"
}
```

## Security and Reliability

- Environment variables are used to protect API credentials.
- `.env` files are excluded from Git.
- Hardware detection uses predefined PowerShell commands.
- Gemini requests are handled through the backend.
- Chat input is validated.
- Hardware information is provided to the AI as structured context.
- Temporary Gemini API errors are handled with user-friendly messages.
- The AI is instructed not to invent missing hardware specifications.

## Current Limitations

- Actual hardware detection currently supports local Windows execution.
- The public deployment uses demonstration hardware data.
- Gemini API availability and usage limits can affect AI responses.
- Hardware upgrade compatibility cannot be confirmed without motherboard and device-specific information.
- Large local AI workloads depend on available RAM and GPU memory.

## Future Improvements

- Linux hardware detection support.
- Tool-calling architecture for dynamic hardware inspection.
- More detailed motherboard and RAM slot detection.
- Hardware upgrade compatibility analysis.
- Local LLM integration.
- Improved AI response validation.
- Hardware monitoring and historical performance tracking.

## Author

**Prakash**

Aspiring Software Developer | MERN Stack Developer | Data Analyst

- GitHub: https://github.com/prakash-v181
- Project: https://github.com/prakash-v181/ai-hardware-assistant

---

*Built as a practical project to explore system hardware detection, backend development, React applications, and AI-powered recommendations.*

Updated the AI Hardware Assistant – Windows Edition with the following improvements:

- Added demo hardware mode with sample CPU, RAM, GPU, storage, and system information.
- Improved AI chat handling to identify demo hardware data and avoid presenting sample specifications as real device information.
- Improved backend API configuration for cloud deployment.
- Updated frontend integration with the backend API.
- Configured the backend deployment on Render.
- Deployed the React frontend on Vercel.
- Updated project documentation and README with project details, features, setup instructions, and API endpoints.

**Live Demo:** https://ai-hardware-assistant.vercel.app/

**GitHub Repository:** https://github.com/prakash-v181/ai-hardware-assistant

This project demonstrates Windows hardware detection, React frontend development, Node.js and Express backend development, and AI-powered hardware recommendations using Google Gemini API.
