# Text-to-Speech Generator - MVP Definition

## Core Vision
**User pastes text → Clicks button → Downloads beautiful AI audio in under 30 seconds**

The MVP strips away everything non-essential to focus on the magical moment: transforming text into natural-sounding speech instantly.

## MVP Feature Set

### What's IN (The Magic)

#### 1. Single Text Input
- One textarea on the page
- Accepts 1-4000 characters
- Real-time character counter
- Simple placeholder: "Paste your text here..."

#### 2. One Perfect Voice
- **Default to "Alloy"** (OpenAI's most neutral, versatile voice)
- No selection UI needed for MVP
- Users experience quality immediately without decision paralysis

#### 3. Generate Button
- Single prominent "Generate Speech" button
- Shows loading spinner when processing
- Disabled state during generation

#### 4. Instant Download
- Auto-downloads MP3 as soon as generation completes
- Filename: `speech-{timestamp}.mp3`
- No audio player needed in MVP - users can play locally

#### 5. Error Handling
- Simple error message display
- "Something went wrong. Please try again."
- Clear button to reset on error

### Backend - The Simplest API

#### Single Endpoint: POST /api/generate
```
Request:
{
  "text": "string (required, 1-4000 chars)"
}

Response:
- Success: Audio file stream (MP3)
- Error: JSON with error message
```

#### Backend Implementation
- Express server with single route
- OpenAI TTS API integration (tts-1 model, alloy voice)
- Stream audio directly to client (no temp files)
- Basic input validation
- Environment variable for API key
- CORS enabled for local development

### Frontend - Ultra Minimal

#### Single Page Components
1. **Textarea** - for text input
2. **Character Counter** - shows X/4000
3. **Generate Button** - triggers API call
4. **Status Message** - loading/error states

#### User Flow (30 Second Target)
```
0s  → User pastes text
2s  → User clicks "Generate Speech"
2s  → Loading spinner appears
5s  → Backend calls OpenAI API
12s → Audio generates (typical time)
15s → Audio streams back to client
16s → Browser auto-downloads MP3
18s → User opens file and plays
```

**Total: ~18 seconds from paste to audio playback**

## Technical Implementation

### Backend Stack
```
- Node.js (v18+)
- Express (minimal setup)
- openai npm package (official SDK)
- dotenv (environment variables)
- cors (frontend connection)
```

### Backend File Structure
```
backend/
├── server.js          (main Express app)
├── .env               (OPENAI_API_KEY)
├── .env.example       (template)
├── package.json
└── .gitignore
```

### Frontend Stack
```
- React (Create React App or Vite)
- Axios (HTTP requests)
- Basic CSS (no framework needed)
```

### Frontend File Structure
```
frontend/
├── src/
│   ├── App.jsx        (single component app)
│   ├── App.css        (minimal styling)
│   └── main.jsx       (entry point)
├── package.json
└── .env               (API_URL)
```

## MVP Development Checklist

### Phase 1: Backend Core (2-3 hours)
- [ ] Initialize Node.js project
- [ ] Install dependencies (express, openai, cors, dotenv)
- [ ] Create `.env` with OPENAI_API_KEY
- [ ] Build single POST /api/generate endpoint
- [ ] Integrate OpenAI TTS API
- [ ] Test with curl/Postman
- [ ] Handle basic errors

### Phase 2: Frontend Core (2-3 hours)
- [ ] Initialize React project
- [ ] Build single-page UI (textarea + button)
- [ ] Add character counter
- [ ] Implement API call to backend
- [ ] Add loading state
- [ ] Implement auto-download on response
- [ ] Style with basic CSS

### Phase 3: Integration & Testing (1-2 hours)
- [ ] Connect frontend to backend
- [ ] Test complete flow end-to-end
- [ ] Test error scenarios
- [ ] Verify download works in different browsers
- [ ] Performance check (<30s target)

### Phase 4: Polish (1 hour)
- [ ] Add simple error messages
- [ ] Improve loading UX
- [ ] Write README with setup instructions
- [ ] Prepare for Railway deployment

**Total MVP Development Time: 6-9 hours**

## What's OUT (Post-MVP)

The following features are deliberately excluded to ship fast:

- ❌ Voice selection (use Alloy only)
- ❌ Audio player/preview (download only)
- ❌ Model selection (tts-1 is fast enough)
- ❌ Multiple format options (MP3 only)
- ❌ Speech speed control
- ❌ Custom filenames
- ❌ Text file upload
- ❌ History/saved generations
- ❌ User accounts
- ❌ Rate limiting (add when deploying)
- ❌ Analytics
- ❌ Fancy UI animations

## Success Metrics

The MVP is successful when:

1. ✅ User can paste text and get audio in <30 seconds
2. ✅ Audio quality sounds natural and clear
3. ✅ Error handling prevents crashes
4. ✅ Works in Chrome, Firefox, Safari
5. ✅ Backend successfully integrates OpenAI API
6. ✅ Code is clean and deployable

## The Magic Moment

**User Experience:**
```
1. Opens app
2. Sees single textarea with clear prompt
3. Pastes their favorite quote/text
4. Clicks one button
5. Waits ~10-15 seconds (with visual feedback)
6. MP3 automatically downloads
7. Opens file → hears beautiful AI voice reading their text
8. 🤯 "That was easy and sounds amazing!"
```

This is the core magic. Everything else is distraction.

## Next Steps After MVP

Once MVP is working and deployed:

1. **Add voice selection** (quick win, big UX improvement)
2. **Add in-browser audio player** (preview before download)
3. **Improve error handling** (specific error messages)
4. **Add rate limiting** (prevent abuse)
5. **Deploy to Railway** (production environment)
6. **Add model selection** (tts-1-hd for quality option)

## API Usage Notes

### OpenAI TTS Pricing (as of MVP)
- tts-1: $0.015 per 1,000 characters
- Average request (500 chars): ~$0.0075
- Budget $10 → ~1,333 generations

### Rate Limits (OpenAI Free Tier)
- 3 RPM (requests per minute)
- 200 RPD (requests per day)

For MVP testing, this is plenty. Add rate limiting before public launch.

## Environment Setup

### Required Environment Variables

**Backend (.env)**
```
OPENAI_API_KEY=sk-...
PORT=3001
NODE_ENV=development
```

**Frontend (.env)**
```
VITE_API_URL=http://localhost:3001
```

### Quick Start Commands

**Backend:**
```bash
cd backend
npm install
node server.js
```

**Frontend:**
```bash
cd frontend
npm install
npm run dev
```

## Key Design Decisions

1. **One voice only** - Removes decision fatigue, ships faster
2. **Auto-download** - Skips player complexity, still delivers value
3. **No database** - Stateless = simpler deployment
4. **Streaming response** - Faster than temp files
5. **Basic error handling** - Good enough for MVP, iterate later
6. **Minimal UI** - Function over form, beauty in simplicity

## The Bottom Line

**MVP Goal:** Prove the concept works. Show that OpenAI's TTS API can be integrated into a simple web app that delivers high-quality audio in seconds.

**Not MVP Goal:** Build a production-ready, feature-complete application.

Ship this MVP in a weekend. Learn from users. Iterate based on feedback.
