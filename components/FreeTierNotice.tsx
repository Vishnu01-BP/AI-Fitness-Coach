'use client';

import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Clock, Sparkles, Loader2 } from 'lucide-react';

interface FreeTierNoticeProps {
  variant?: 'info' | 'loading';
}

export function FreeTierNotice({ variant = 'info' }: FreeTierNoticeProps) {
  if (variant === 'loading') {
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <Card className="bg-blue-50 dark:bg-blue-950/20 border-blue-200 dark:border-blue-800">
          <CardContent className="p-4">
            <div className="flex items-start gap-3">
              <Loader2 className="w-5 h-5 text-blue-600 dark:text-blue-400 animate-spin mt-0.5 flex-shrink-0" />
              <div className="flex-1">
                <p className="text-sm font-medium text-blue-900 dark:text-blue-100 mb-1">
                  Generating Your Personalized Plan
                </p>
                <p className="text-xs text-blue-700 dark:text-blue-300">
                  We're using free-tier AI models to keep this service accessible. This may take 30-60 seconds. 
                  Please wait patiently while we create your custom fitness plan.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="mb-6"
    >
      <Card className="bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-950/20 dark:to-orange-950/20 border-amber-200 dark:border-amber-800">
        <CardContent className="p-4">
          <div className="flex items-start gap-3">
            <div className="flex-shrink-0 mt-0.5">
              <div className="w-10 h-10 rounded-full bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-amber-600 dark:text-amber-400" />
              </div>
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <Clock className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                <h4 className="text-sm font-semibold text-amber-900 dark:text-amber-100">
                  Free Tier Service Notice
                </h4>
              </div>
              <p className="text-xs text-amber-800 dark:text-amber-200 leading-relaxed">
                This application uses <strong>free-tier AI models</strong> to provide accessible fitness planning. 
                Plan generation typically takes <strong>30-60 seconds</strong>. We appreciate your patience as 
                we create your personalized workout and diet plan. Thank you for understanding!
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

