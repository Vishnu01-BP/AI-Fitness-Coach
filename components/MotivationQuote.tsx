'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Sparkles, RefreshCw } from 'lucide-react';

export function MotivationQuote() {
  const [quote, setQuote] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);
  const [mounted, setMounted] = useState(false);

  const fetchQuote = async () => {
    setIsLoading(true);
    try {
      const response = await fetch('/api/motivation');
      const data = await response.json();
      setQuote(data.quote);
      // Cache in localStorage with today's date (only on client)
      if (typeof window !== 'undefined') {
        localStorage.setItem('motivationQuote', JSON.stringify({
          quote: data.quote,
          date: new Date().toDateString(),
        }));
      }
    } catch (error) {
      console.error('Error fetching quote:', error);
      setQuote("Your body can do it. It's your mind you need to convince.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    // Mark as mounted to prevent hydration mismatch
    setMounted(true);
    
    // Check if we have a cached quote for today (only on client)
    if (typeof window !== 'undefined') {
      const cached = localStorage.getItem('motivationQuote');
      if (cached) {
        try {
          const { quote: cachedQuote, date } = JSON.parse(cached);
          if (date === new Date().toDateString()) {
            setQuote(cachedQuote);
            return;
          }
        } catch (e) {
          // Invalid cache, fetch new quote
        }
      }
    }
    fetchQuote();
  }, []);

  // Prevent hydration mismatch by not rendering content until mounted
  if (!mounted) {
    return (
      <Card className="bg-gradient-to-r from-primary/10 to-primary/5 border-primary/20">
        <CardContent className="p-6">
          <div className="flex items-start gap-4">
            <Sparkles className="w-6 h-6 text-primary mt-1 flex-shrink-0" />
            <div className="flex-1">
              <p className="text-lg font-medium italic">
                "Your body can do it. It's your mind you need to convince."
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="bg-gradient-to-r from-primary/10 to-primary/5 border-primary/20">
      <CardContent className="p-6">
        <div className="flex items-start gap-4">
          <Sparkles className="w-6 h-6 text-primary mt-1 flex-shrink-0" />
          <div className="flex-1">
            <motion.p
              key={quote}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-lg font-medium italic"
            >
              "{quote || 'Loading...'}"
            </motion.p>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={fetchQuote}
            disabled={isLoading}
            className="flex-shrink-0"
          >
            <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

