# Quick Setup Guide

## 1. Install Dependencies

```bash
npm install
```

## 2. Set Up Environment Variables

Create a `.env.local` file in the root directory:

```env
GEMINI_API_KEY=your_gemini_api_key_here
ELEVENLABS_API_KEY=your_elevenlabs_api_key_here
REPLICATE_API_KEY=your_replicate_api_key_here
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url_here
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key_here
```

### Getting API Keys:

1. **Google Gemini**: 
   - Visit https://makersuite.google.com/app/apikey
   - Create a new API key
   - Free tier available

2. **ElevenLabs** (Optional for voice features):
   - Sign up at https://elevenlabs.io
   - Get API key from dashboard

3. **Replicate** (Optional for image generation):
   - Sign up at https://replicate.com
   - Get API token from account settings
   - **Note**: Replicate uses pay-as-you-go pricing (requires credits)
   - Add credits at https://replicate.com/account/billing to enable image generation

4. **Supabase**:
   - Create project at https://supabase.com
   - Run the SQL from `supabase-schema.sql` in SQL Editor
   - Copy project URL and anon key

## 3. Set Up Supabase Database

1. Go to your Supabase project
2. Navigate to SQL Editor
3. Copy and paste the contents of `supabase-schema.sql`
4. Run the SQL to create the `plans` table

## 4. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 5. Build for Production

```bash
npm run build
npm start
```

## Notes

- The app will work without ElevenLabs and Replicate API keys, but voice and image features will be disabled
- Google Gemini API key is required for plan generation
- Supabase is required for saving plans (but the app will work without it for viewing generated plans)

