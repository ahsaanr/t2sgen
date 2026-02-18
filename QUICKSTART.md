# Quick Start Guide

Get the Text-to-Speech Generator running in 3 minutes!

## Prerequisites Checklist

- [ ] Node.js 18+ installed (`node --version`)
- [ ] OpenAI API key ready ([Get one](https://platform.openai.com/api-keys))

## Step 1: Setup Backend (1 minute)

```bash
# Navigate to backend folder
cd backend

# Install dependencies (first time only)
npm install

# Create .env file and add your OpenAI API key
echo "OPENAI_API_KEY=sk-your-api-key-here" > .env
echo "PORT=3001" >> .env
echo "NODE_ENV=development" >> .env

# Edit .env and replace 'sk-your-api-key-here' with your actual key
```

**IMPORTANT:** Replace `sk-your-api-key-here` with your real OpenAI API key!

## Step 2: Setup Frontend (30 seconds)

```bash
# Navigate to frontend folder (from project root)
cd ../frontend

# Install dependencies (first time only)
npm install
```

The `.env` file should already exist with the correct backend URL.

## Step 3: Run the Application

**Terminal 1 - Backend:**
```bash
cd backend
npm start
```

Wait for: `Server running on http://localhost:3001`

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

Wait for: `Local: http://localhost:5173/`

## Step 4: Test It Out!

1. Open browser to `http://localhost:5173/`
2. Type or paste some text (try: "Hello world! This is a test of the text to speech system.")
3. Click "Generate Speech"
4. Wait 10-15 seconds
5. MP3 file downloads automatically
6. Open the MP3 and hear your text spoken!

## Troubleshooting

**Backend error: "OPENAI_API_KEY is not set"**
- Make sure you created `/backend/.env` and added your API key

**Frontend can't connect to backend**
- Make sure backend is running on port 3001
- Check `/frontend/.env` has `VITE_API_URL=http://localhost:3001`

**OpenAI API error**
- Verify your API key is valid
- Check you have credits in your OpenAI account
- Make sure you're not exceeding rate limits (3 requests/minute)

## Next Steps

- See README.md for full documentation
- Check scope.md for project details
- Review mvp.md for MVP features
- See design.md for UI specifications

---

**That's it! You're ready to convert text to speech!** 🎤
