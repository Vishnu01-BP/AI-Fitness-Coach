'use client';

import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  ArrowLeft,
  Layers,
  Code,
  Database,
  Zap,
  Palette,
  FileText,
  Mic,
  Image as ImageIcon,
  Download,
  Moon,
  Smartphone
} from 'lucide-react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function TechStackPage() {
  const router = useRouter();

  const techCategories = [
    {
      title: 'Frontend Framework',
      icon: Code,
      items: [
        { name: 'Next.js 16', description: 'React framework with App Router, Server Components, and API Routes' },
        { name: 'React 19', description: 'Latest React with improved performance and features' },
        { name: 'TypeScript', description: 'Type-safe JavaScript for better development experience' },
      ]
    },
    {
      title: 'Styling & UI',
      icon: Palette,
      items: [
        { name: 'Tailwind CSS', description: 'Utility-first CSS framework for rapid UI development' },
        { name: 'Shadcn UI', description: 'Beautiful, accessible component library built on Radix UI' },
        { name: 'Framer Motion', description: 'Production-ready motion library for React animations' },
        { name: 'Lucide React', description: 'Beautiful & consistent icon toolkit' },
      ]
    },
    {
      title: 'AI & Machine Learning',
      icon: Zap,
      items: [
        { name: 'Google Gemini API', description: 'Advanced AI model for generating workout and diet plans' },
        { name: 'ElevenLabs TTS', description: 'High-quality text-to-speech for reading plans aloud' },
        { name: 'Replicate', description: 'AI image generation using Stable Diffusion models' },
      ]
    },
    {
      title: 'Backend & Database',
      icon: Database,
      items: [
        { name: 'Next.js API Routes', description: 'Serverless API endpoints for backend logic' },
        { name: 'Supabase', description: 'Open-source Firebase alternative with PostgreSQL database' },
        { name: 'PostgreSQL', description: 'Advanced relational database with Row Level Security' },
      ]
    },
    {
      title: 'Forms & Validation',
      icon: FileText,
      items: [
        { name: 'React Hook Form', description: 'Performant forms with easy validation' },
        { name: 'Zod', description: 'TypeScript-first schema validation library' },
        { name: 'Hookform Resolvers', description: 'Validation resolver for React Hook Form' },
      ]
    },
    {
      title: 'Utilities & Tools',
      icon: Layers,
      items: [
        { name: 'jsPDF', description: 'Client-side PDF generation library' },
        { name: 'html2canvas', description: 'Screenshots of DOM elements for PDF export' },
        { name: 'next-themes', description: 'Perfect dark mode support for Next.js' },
        { name: 'class-variance-authority', description: 'Utilities for building component variants' },
        { name: 'clsx & tailwind-merge', description: 'Conditional className utilities' },
      ]
    },
    {
      title: 'Features',
      icon: Smartphone,
      items: [
        { name: 'AI-Powered Plan Generation', description: 'Personalized workout and diet plans using Gemini AI' },
        { name: 'Text-to-Speech', description: 'Voice narration of fitness plans using ElevenLabs' },
        { name: 'Image Generation', description: 'Visual representations of exercises and meals' },
        { name: 'PDF Export', description: 'Download complete fitness plans as PDF documents' },
        { name: 'Dark/Light Mode', description: 'Theme switching with system preference detection' },
        { name: 'Responsive Design', description: 'Mobile-first design that works on all devices' },
        { name: 'Plan Storage', description: 'Save and retrieve plans using Supabase database' },
        { name: 'Multi-step Forms', description: 'Smooth form experience with progress tracking' },
      ]
    },
  ];

  return (
    <main className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="flex items-center justify-between mb-8">
          <Button
            variant="ghost"
            onClick={() => router.push('/')}
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Button>
          <Button variant="outline" asChild>
            <Link href="/about">
              Developer Info
            </Link>
          </Button>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          {/* Header */}
          <Card className="text-center">
            <CardHeader>
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.1 }}
                className="flex items-center justify-center gap-3 mb-4"
              >
                <Layers className="w-10 h-10 text-primary" />
                <CardTitle className="text-4xl font-bold">
                  Tech Stack
                </CardTitle>
              </motion.div>
              <CardDescription className="text-lg">
                Complete technology stack powering the AI Fitness Coach application
              </CardDescription>
            </CardHeader>
          </Card>

          {/* Tech Categories */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {techCategories.map((category, categoryIndex) => (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + categoryIndex * 0.1 }}
              >
                <Card className="h-full">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <category.icon className="w-6 h-6 text-primary" />
                      {category.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {category.items.map((item, itemIndex) => (
                        <motion.div
                          key={item.name}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.3 + categoryIndex * 0.1 + itemIndex * 0.05 }}
                          className="border-l-4 border-primary/30 pl-4"
                        >
                          <h4 className="font-semibold text-primary mb-1">
                            {item.name}
                          </h4>
                          <p className="text-sm text-muted-foreground">
                            {item.description}
                          </p>
                        </motion.div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Architecture Overview */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Layers className="w-6 h-6" />
                Architecture Overview
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 }}
                  className="prose prose-sm max-w-none"
                >
                  <h4 className="font-semibold mb-2">Application Architecture</h4>
                  <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                    <li><strong>Frontend:</strong> Next.js App Router with React Server Components and Client Components</li>
                    <li><strong>API Layer:</strong> Next.js API Routes handling AI generation, voice synthesis, and image generation</li>
                    <li><strong>Database:</strong> Supabase PostgreSQL with Row Level Security for anonymous plan storage</li>
                    <li><strong>AI Integration:</strong> Google Gemini for plan generation with fallback model support</li>
                    <li><strong>External Services:</strong> ElevenLabs for TTS, Replicate for image generation</li>
                  </ul>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.9 }}
                  className="prose prose-sm max-w-none"
                >
                  <h4 className="font-semibold mb-2">Key Features Implementation</h4>
                  <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                    <li><strong>Dynamic Prompt Engineering:</strong> AI prompts are generated based on user input for personalized results</li>
                    <li><strong>Retry Logic:</strong> Automatic fallback system tries multiple AI models if one fails</li>
                    <li><strong>Error Handling:</strong> Graceful degradation when external services are unavailable</li>
                    <li><strong>State Management:</strong> React hooks for local state, Supabase for persistent storage</li>
                    <li><strong>Type Safety:</strong> Full TypeScript coverage with Zod schema validation</li>
                  </ul>
                </motion.div>
              </div>
            </CardContent>
          </Card>

          {/* Performance & Optimization */}
          <Card>
            <CardHeader>
              <CardTitle>Performance & Optimization</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold mb-2">Optimizations</h4>
                  <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                    <li>Server-side rendering for initial load</li>
                    <li>Code splitting with Next.js</li>
                    <li>Image optimization with Next.js Image</li>
                    <li>Lazy loading for heavy components</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Best Practices</h4>
                  <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                    <li>TypeScript for type safety</li>
                    <li>Component-based architecture</li>
                    <li>Reusable UI components</li>
                    <li>Error boundaries for resilience</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </main>
  );
}

