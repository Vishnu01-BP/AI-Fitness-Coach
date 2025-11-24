# 💪 AI Fitness Coach App

An AI-powered fitness assistant built using Next.js that generates personalized workout and diet plans using Google Gemini LLM.

## 🚀 Features

- **Personalized Plans**: Generate custom workout and diet plans based on user details
- **AI-Powered**: Uses Google Gemini for intelligent plan generation
- **Voice Features**: Text-to-speech using ElevenLabs to read plans aloud
- **Image Generation**: Visual representations of exercises and meals using Replicate
- **PDF Export**: Download your complete fitness plan as PDF
- **Dark/Light Mode**: Toggle between themes
- **Plan Storage**: Save plans to Supabase database
- **Smooth Animations**: Beautiful UI with Framer Motion

## 🛠️ Tech Stack

- **Frontend**: Next.js 16 (App Router), React, TypeScript
- **Styling**: Tailwind CSS, Shadcn UI
- **AI**: Google Gemini (gemini-1.5-flash)
- **Voice**: ElevenLabs TTS API
- **Images**: Replicate (Stable Diffusion) - *Note: Pay-as-you-go pricing, requires credits*
- **Storage**: Supabase (PostgreSQL)
- **PDF**: jsPDF + html2canvas
- **Animations**: Framer Motion
- **Forms**: React Hook Form + Zod

## 📋 Prerequisites

- Node.js 18+ installed
- npm or yarn package manager
- Supabase account (free tier works)
- Google Gemini API key
- ElevenLabs API key (optional, for voice features)
- Replicate API key (optional, for image generation)

## 🔧 Setup Instructions

### 1. Clone and Install

```bash
npm install
```

### 2. Environment Variables

Create a `.env.local` file in the root directory:

```env
GEMINI_API_KEY=your_gemini_api_key_here
ELEVENLABS_API_KEY=your_elevenlabs_api_key_here
REPLICATE_API_KEY=your_replicate_api_key_here
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url_here
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key_here
```

### 3. Supabase Setup

1. Create a new Supabase project at [supabase.com](https://supabase.com)
2. Go to SQL Editor and run the SQL from `supabase-schema.sql`
3. Copy your project URL and anon key to `.env.local`

### 4. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure

```
├── app/
│   ├── api/              # API routes
│   ├── plan/[id]/        # View saved plan page
│   ├── layout.tsx        # Root layout
│   ├── page.tsx          # Homepage
│   └── globals.css       # Global styles
├── components/
│   ├── ui/               # Shadcn UI components
│   ├── UserInputForm.tsx # Multi-step form
│   ├── PlanDisplay.tsx   # Main plan display
│   ├── WorkoutPlan.tsx   # Workout plan component
│   ├── DietPlan.tsx      # Diet plan component
│   ├── AITips.tsx        # Tips component
│   ├── VoicePlayer.tsx   # TTS player
│   ├── ImageModal.tsx    # Image modal
│   ├── MotivationQuote.tsx # Daily quote
│   └── ThemeProvider.tsx # Theme provider
├── lib/
│   ├── gemini-service.ts      # Gemini API integration
│   ├── elevenlabs-service.ts # ElevenLabs integration
│   ├── image-generation-service.ts # Image generation
│   ├── supabase.ts            # Supabase client
│   ├── plan-storage.ts        # Plan storage functions
│   ├── pdf-export.ts          # PDF export
│   └── utils.ts               # Utility functions
└── types/
    └── index.ts               # TypeScript types
```

## 🎯 Usage

1. Fill out the multi-step form with your details:
   - Personal information (name, age, gender)
   - Body metrics (height, weight)
   - Fitness goals and level
   - Dietary preferences
   - Optional health information

2. Click "Generate Plan" to create your personalized fitness plan

3. Explore your plan:
   - View workout routines with sets, reps, and rest times
   - Check your daily meal plan
   - Read AI-generated tips and motivation
   - Click on exercises/meals to see images
   - Use "Read My Plan" to listen to your plan

4. Save or export:
   - Save plan to Supabase
   - Export as PDF
   - Regenerate if needed

## 🔑 API Keys Setup

### Google Gemini
1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Create a new API key
3. Add to `.env.local`

### ElevenLabs (Optional)
1. Sign up at [ElevenLabs](https://elevenlabs.io)
2. Get your API key from dashboard
3. Add to `.env.local`

### Replicate (Optional)
1. Sign up at [Replicate](https://replicate.com)
2. **Important**: Replicate uses pay-as-you-go pricing (not a free tier)
3. Add credits to your account at [Replicate Billing](https://replicate.com/account/billing)
4. Pricing: ~$0.0001/sec for CPU, ~$0.0014/sec for GPU models
2. Get your API token from account settings
3. Add to `.env.local`

## 🚢 Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Import project in Vercel
3. Add environment variables in Vercel dashboard
4. Deploy!

The app is optimized for Vercel deployment with Next.js.

## 📝 Notes

- The app uses Google Gemini 1.5 Flash model (free tier available)
- Image generation uses Replicate's Stable Diffusion model (pay-as-you-go, requires credits)
- Plans are stored in Supabase without authentication (anonymous access)
- Voice features require ElevenLabs API key
- All features are optional - the app works without voice/image APIs

## 🐛 Troubleshooting

- **API Errors**: Check that all API keys are correctly set in `.env.local`
- **Supabase Errors**: Ensure RLS policies are set correctly (see `supabase-schema.sql`)
- **Build Errors**: Make sure all dependencies are installed with `npm install`

## 📄 License

MIT License - feel free to use this project for your own purposes!

