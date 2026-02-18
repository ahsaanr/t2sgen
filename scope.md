# Text-to-Speech Generator - Project Scope

## Overview
A web application that converts user-provided text into natural-sounding audio files using OpenAI's Text-to-Speech API. The app focuses on backend API integration with a simple, functional frontend for user interaction.

## Tech Stack
- **Backend**: Node.js + Express
- **Frontend**: React
- **API**: OpenAI TTS API
- **Deployment**: Railway
- **Storage**: No database (stateless application)

## Core Features

### 1. Text Input
- Users can paste or type text into a text area
- Character count display to show input length
- Input validation (minimum/maximum character limits)
- Clear/reset button to empty the text area

### 2. Voice Selection
- Dropdown or radio button interface to select from OpenAI's available voices:
  - Alloy
  - Echo
  - Fable
  - Onyx
  - Nova
  - Shimmer
- Voice preview/description to help users choose

### 3. Audio Generation
- "Generate Audio" button to trigger TTS conversion
- Loading state/spinner while audio is being generated
- Error handling with user-friendly error messages
- Success notification when audio is ready

### 4. Audio Playback
- Built-in audio player to preview generated speech
- Play/pause controls
- Volume control
- Playback progress indicator

### 5. Audio Download
- Download button to save MP3 file to user's device
- Automatic filename generation (e.g., `tts-{timestamp}.mp3`)
- High-quality audio output (MP3 format)

## Backend Functionality

### API Endpoints

#### POST /api/generate-speech
- **Purpose**: Generate speech from text
- **Request Body**:
  ```
  {
    "text": "string (required)",
    "voice": "string (required, one of: alloy|echo|fable|onyx|nova|shimmer)",
    "model": "tts-1" or "tts-1-hd" (optional, default: tts-1)
  }
  ```
- **Response**: Audio file stream (MP3)
- **Error Handling**:
  - Invalid input validation
  - OpenAI API errors
  - Rate limiting
  - Network failures

#### GET /api/voices
- **Purpose**: Retrieve list of available voices
- **Response**: Array of voice objects with names and descriptions

#### GET /health
- **Purpose**: Health check endpoint
- **Response**: API status and uptime

### Backend Features
- Environment variable management for OpenAI API key
- Request validation middleware
- Error handling middleware
- CORS configuration for frontend-backend communication
- Audio stream handling from OpenAI API
- Temporary file management (if needed)
- Rate limiting to prevent abuse
- Request logging

## Frontend Functionality

### Main Interface Components

#### TextInput Component
- Large textarea for text input
- Character counter
- Clear button
- Input validation feedback

#### VoiceSelector Component
- Voice selection UI (dropdown or cards)
- Selected voice highlighting
- Voice descriptions

#### AudioPlayer Component
- HTML5 audio player with custom controls
- Waveform or progress bar
- Download button integrated

#### StatusIndicator Component
- Loading spinner during generation
- Success/error messages
- Progress feedback

### User Experience Flow
1. User lands on single-page application
2. User enters text into textarea
3. User selects preferred voice
4. User clicks "Generate Speech" button
5. Loading indicator shows while processing
6. Audio player appears with generated speech
7. User can play audio to preview
8. User can download MP3 file

## Non-Functional Requirements

### Performance
- Audio generation response time < 10 seconds for typical inputs
- Smooth UI interactions with no blocking
- Efficient streaming of audio data

### Reliability
- Graceful error handling for API failures
- User-friendly error messages
- Retry mechanism for transient failures

### Security
- API key stored securely in environment variables
- Input sanitization to prevent injection attacks
- CORS properly configured
- No sensitive data logging

### Scalability
- Stateless design for horizontal scaling
- No persistent storage requirements
- Suitable for Railway's deployment model

### Usability
- Clean, intuitive interface
- Responsive design (mobile-friendly)
- Clear feedback for all user actions
- Accessible UI elements

## Out of Scope (Not Included)

- User authentication/accounts
- Database or persistent storage
- History of generated audio files
- Audio editing capabilities
- Multiple language selection (uses OpenAI defaults)
- Batch processing of multiple texts
- Custom voice training
- Advanced audio format options beyond MP3
- Text file upload (paste only)
- SSML support for advanced speech control
- Payment/subscription features

## Development Phases

### Phase 1: Backend Setup
- Initialize Node.js/Express project
- Configure OpenAI API integration
- Build `/api/generate-speech` endpoint
- Test audio generation and streaming

### Phase 2: Frontend Setup
- Initialize React project
- Build basic UI components
- Implement form handling
- Style with CSS/component library

### Phase 3: Integration
- Connect frontend to backend API
- Implement audio playback functionality
- Add download functionality
- Error handling and loading states

### Phase 4: Polish & Deploy
- UI/UX refinements
- Comprehensive error handling
- Environment configuration for Railway
- Documentation (README)
- Deploy to Railway

## Environment Variables Required
- `OPENAI_API_KEY`: OpenAI API key for TTS access
- `PORT`: Server port (default: 3001)
- `NODE_ENV`: Environment mode (development/production)
- `FRONTEND_URL`: Frontend URL for CORS (Railway deployment)

## Success Criteria
- Users can successfully convert text to speech
- Audio files are high quality and natural-sounding
- Interface is intuitive and responsive
- Application deploys successfully on Railway
- Error handling provides clear feedback
- Download functionality works across browsers

## Future Enhancements (Post-MVP)
- Speed control for audio playback
- Model selection (tts-1 vs tts-1-hd)
- Text-to-speech with SSML markup
- Share generated audio via URL
- API usage statistics
- Multiple audio format downloads
- Browser speech synthesis fallback
