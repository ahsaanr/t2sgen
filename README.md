# Text-to-Speech Generator

A simple and elegant web application that converts text into natural-sounding speech using OpenAI's Text-to-Speech API. Built with Node.js, Express, and React.

## Features

- **Instant Text-to-Speech**: Convert up to 4,000 characters of text into high-quality audio
- **Natural Voice**: Uses OpenAI's "Alloy" voice for neutral, clear speech
- **Auto-Download**: Generated MP3 files automatically download to your device
- **Real-time Validation**: Character counter and input validation
- **Clean UI**: Simple, professional interface focused on the text input
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Keyboard Shortcuts**: Ctrl/Cmd + Enter to generate speech quickly

## Tech Stack

**Backend:**
- Node.js + Express
- OpenAI SDK (Text-to-Speech API)
- CORS for cross-origin requests
- dotenv for environment variables

**Frontend:**
- React (Vite)
- Vanilla CSS (no framework dependencies)
- Fetch API for backend communication

## Project Structure

```
t2sgen/
├── backend/
│   ├── server.js          # Express server with TTS endpoint
│   ├── package.json       # Backend dependencies
│   ├── .env               # Environment variables (not in git)
│   └── .env.example       # Environment template
├── frontend/
│   ├── src/
│   │   ├── App.jsx        # Main React component
│   │   ├── App.css        # Component styles
│   │   └── index.css      # Global styles
│   ├── package.json       # Frontend dependencies
│   └── .env               # Frontend environment config
├── scope.md              # Project scope document
├── mvp.md                # MVP definition
├── design.md             # UI/UX design specs
└── README.md             # This file
```

## Prerequisites

- Node.js 18+ installed
- OpenAI API key ([Get one here](https://platform.openai.com/api-keys))
- npm or yarn package manager

## Setup Instructions

### 1. Clone or Download the Project

```bash
cd /path/to/t2sgen
```

### 2. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create .env file from template
cp .env.example .env

# Edit .env and add your OpenAI API key
# OPENAI_API_KEY=sk-your-api-key-here
# PORT=3001
# NODE_ENV=development
```

**Important:** Get your OpenAI API key from https://platform.openai.com/api-keys

### 3. Frontend Setup

```bash
# Navigate to frontend directory (from project root)
cd frontend

# Install dependencies
npm install

# The .env file should already exist with:
# VITE_API_URL=http://localhost:3001
```

## Running the Application

You'll need **two terminal windows** - one for backend, one for frontend.

### Terminal 1: Start the Backend

```bash
cd backend
npm start
```

You should see:
```
╔═══════════════════════════════════════════════════════╗
║  Text-to-Speech Generator - Backend Server           ║
║  Server running on http://localhost:3001             ║
║  Environment: development                            ║
╚═══════════════════════════════════════════════════════╝
```

### Terminal 2: Start the Frontend

```bash
cd frontend
npm run dev
```

You should see something like:
```
  VITE v5.x.x  ready in xxx ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

### 4. Open in Browser

Navigate to `http://localhost:5173/` (or the URL shown in your terminal)

## Usage

1. **Enter Text**: Paste or type your text into the textarea (max 4,000 characters)
2. **Generate Speech**: Click the "Generate Speech" button
3. **Wait**: Processing takes 10-15 seconds on average
4. **Download**: The MP3 file will automatically download when ready
5. **Play**: Open the downloaded file to hear your text as speech

### Keyboard Shortcuts

- **Ctrl/Cmd + Enter**: Generate speech from current text

## API Endpoints

### Backend API

#### POST `/api/generate`
Generate speech from text

**Request:**
```json
{
  "text": "Your text here (1-4000 characters)"
}
```

**Response:**
- Success: Audio file stream (audio/mpeg)
- Error: JSON with error message

#### GET `/health`
Health check endpoint

**Response:**
```json
{
  "status": "ok",
  "timestamp": "2025-10-09T...",
  "uptime": 123.456
}
```

## Environment Variables

### Backend (.env)

```bash
OPENAI_API_KEY=sk-...        # Your OpenAI API key (required)
PORT=3001                     # Server port (default: 3001)
NODE_ENV=development          # Environment mode
```

### Frontend (.env)

```bash
VITE_API_URL=http://localhost:3001  # Backend API URL
```

## Pricing & Rate Limits

### OpenAI TTS Pricing
- Model: `tts-1` (standard quality)
- Cost: $0.015 per 1,000 characters
- Example: 500-character text = ~$0.0075

### Rate Limits (OpenAI Free Tier)
- 3 requests per minute (RPM)
- 200 requests per day (RPD)

**Note:** These limits are sufficient for development and testing. Consider implementing rate limiting before public deployment.

## Troubleshooting

### Backend won't start

**Error:** `OPENAI_API_KEY is not set`
- Solution: Make sure you created `.env` file in `/backend` with your API key

**Error:** `Port 3001 already in use`
- Solution: Change `PORT` in `/backend/.env` to a different port (e.g., 3002)

### Frontend can't connect to backend

**Error:** Network error or CORS issue
- Solution 1: Make sure backend is running on port 3001
- Solution 2: Check `VITE_API_URL` in `/frontend/.env` matches backend port

### Audio generation fails

**Error:** OpenAI API error
- Solution: Verify your API key is valid and has credits
- Solution: Check you're not exceeding rate limits (3 requests/minute)

### Download doesn't work

- Try a different browser (Chrome, Firefox, Safari all supported)
- Check browser's download settings aren't blocking automatic downloads

## Development Commands

### Backend

```bash
npm start          # Start the server
npm run dev        # Start with auto-reload (Node 18+)
```

### Frontend

```bash
npm run dev        # Start development server
npm run build      # Build for production
npm run preview    # Preview production build
```

## Future Enhancements

Ideas for post-MVP features:

- [ ] Voice selection (Alloy, Echo, Fable, Onyx, Nova, Shimmer)
- [ ] In-browser audio player with preview
- [ ] Model selection (tts-1 vs tts-1-hd for higher quality)
- [ ] Speech speed control
- [ ] Multiple audio format downloads (MP3, WAV, OGG)
- [ ] Text file upload support
- [ ] History of generated audio files
- [ ] Share generated audio via URL
- [ ] Rate limiting middleware
- [ ] Usage analytics dashboard

## Deployment

### Deploying to Railway

1. Create a Railway account at https://railway.app
2. Install Railway CLI: `npm install -g @railway/cli`
3. Link your project: `railway link`
4. Add environment variables in Railway dashboard
5. Deploy: `railway up`

See Railway docs for detailed deployment instructions.

## License

MIT License - feel free to use this project for learning or personal use.

## Credits

- Built with [OpenAI Text-to-Speech API](https://platform.openai.com/docs/guides/text-to-speech)
- Frontend powered by [React](https://react.dev/) + [Vite](https://vitejs.dev/)
- Backend powered by [Express](https://expressjs.com/)

## Support

For issues or questions:
1. Check the Troubleshooting section above
2. Review OpenAI's [TTS documentation](https://platform.openai.com/docs/guides/text-to-speech)
3. Open an issue in your project repository

---

**Enjoy creating natural-sounding speech from text!** 🎤🔊
