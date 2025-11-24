'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { UserInputForm } from '@/components/UserInputForm';
import { PlanDisplay } from '@/components/PlanDisplay';
import { MotivationQuote } from '@/components/MotivationQuote';
import { FreeTierNotice } from '@/components/FreeTierNotice';
import { Button } from '@/components/ui/button';
import { Moon, Sun, User, Layers } from 'lucide-react';
import { useTheme } from 'next-themes';
import { FitnessPlan, UserData } from '@/types';
import { useToast } from '@/components/ToastProvider';
import Link from 'next/link';

export default function Home() {
  const [plan, setPlan] = useState<FitnessPlan | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isRegenerating, setIsRegenerating] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { theme, setTheme } = useTheme();
  const { showToast } = useToast();

  // Prevent hydration mismatch with theme
  useEffect(() => {
    setMounted(true);
  }, []);

  const handleGeneratePlan = async (userData: UserData) => {
    setIsGenerating(true);
    try {
      const response = await fetch('/api/generate-plan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userData),
      });

      if (!response.ok) {
        throw new Error('Failed to generate plan');
      }

      const data = await response.json();
      setPlan(data);
      showToast('Fitness plan generated successfully!', 'success');
    } catch (error) {
      console.error('Error generating plan:', error);
      showToast('Failed to generate plan. Please try again.', 'error');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleRegenerate = async () => {
    if (!plan) return;
    setIsRegenerating(true);
    try {
      const response = await fetch('/api/generate-plan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(plan.userData),
      });

      if (!response.ok) {
        throw new Error('Failed to regenerate plan');
      }

      const data = await response.json();
      setPlan(data);
      showToast('Plan regenerated successfully!', 'success');
    } catch (error) {
      console.error('Error regenerating plan:', error);
      showToast('Failed to regenerate plan. Please try again.', 'error');
    } finally {
      setIsRegenerating(false);
    }
  };

  const handleReset = () => {
    setPlan(null);
  };

  return (
    <main className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl font-bold bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent"
          >
            💪 AI Fitness Coach
          </motion.h1>
          <div className="flex items-center gap-2">
            <Button variant="ghost" asChild>
              <Link href="/about">
                <User className="w-4 h-4 mr-2" />
                Developer Info
              </Link>
            </Button>
            <Button variant="ghost" asChild>
              <Link href="/tech-stack">
                <Layers className="w-4 h-4 mr-2" />
                Tech Stack
              </Link>
            </Button>
            {mounted && (
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              >
                {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </Button>
            )}
          </div>
        </div>

        {!plan ? (
          <div className="space-y-8">
            <MotivationQuote />
            <UserInputForm onSubmit={handleGeneratePlan} isLoading={isGenerating} />
            {isGenerating && <FreeTierNotice variant="loading" />}
            <FreeTierNotice />
          </div>
        ) : (
          <div className="space-y-6">
            <Button variant="outline" onClick={handleReset} className="mb-4">
              Create New Plan
            </Button>
            <PlanDisplay
              plan={plan}
              onRegenerate={handleRegenerate}
              isRegenerating={isRegenerating}
            />
          </div>
        )}
      </div>
    </main>
  );
}

