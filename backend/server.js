import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import OpenAI from 'openai';

// Load environment variables
dotenv.config();

// Initialize Express app
const app = express();
const PORT = process.env.PORT || 3001;

// Initialize OpenAI client
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// Middleware
app.use(cors());
app.use(express.json());

// Request logging middleware
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
  });
});

// Main TTS generation endpoint
app.post('/api/generate', async (req, res) => {
  try {
    const { text } = req.body;

    // Input validation
    if (!text) {
      return res.status(400).json({
        error: 'Text is required',
        message: 'Please provide text to convert to speech',
      });
    }

    if (typeof text !== 'string') {
      return res.status(400).json({
        error: 'Invalid input',
        message: 'Text must be a string',
      });
    }

    if (text.length < 1) {
      return res.status(400).json({
        error: 'Text too short',
        message: 'Please provide at least 1 character',
      });
    }

    if (text.length > 4000) {
      return res.status(400).json({
        error: 'Text too long',
        message: 'Text must be 4000 characters or less',
      });
    }

    console.log(`Generating speech for ${text.length} characters`);

    // Call OpenAI TTS API
    const mp3 = await openai.audio.speech.create({
      model: 'tts-1',
      voice: 'alloy',
      input: text,
    });

    // Get the audio as a buffer
    const buffer = Buffer.from(await mp3.arrayBuffer());

    // Set headers for audio download
    res.set({
      'Content-Type': 'audio/mpeg',
      'Content-Length': buffer.length,
      'Content-Disposition': `attachment; filename="speech-${Date.now()}.mp3"`,
    });

    // Send the audio file
    res.send(buffer);

    console.log(`Successfully generated ${buffer.length} bytes of audio`);
  } catch (error) {
    console.error('Error generating speech:', error);

    // Handle OpenAI API errors
    if (error.response) {
      return res.status(error.response.status).json({
        error: 'OpenAI API Error',
        message: error.response.data?.error?.message || 'Failed to generate speech',
      });
    }

    // Handle other errors
    res.status(500).json({
      error: 'Server Error',
      message: 'Something went wrong. Please try again.',
    });
  }
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    error: 'Not Found',
    message: 'The requested endpoint does not exist',
  });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err);
  res.status(500).json({
    error: 'Internal Server Error',
    message: 'An unexpected error occurred',
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`
╔═══════════════════════════════════════════════════════╗
║  Text-to-Speech Generator - Backend Server           ║
║  Server running on http://localhost:${PORT}            ║
║  Environment: ${process.env.NODE_ENV || 'development'}                      ║
╚═══════════════════════════════════════════════════════╝
  `);

  // Check if OpenAI API key is configured
  if (!process.env.OPENAI_API_KEY) {
    console.warn('\n⚠️  WARNING: OPENAI_API_KEY is not set in .env file\n');
  }
});
