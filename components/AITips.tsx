'use client';

import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { AITips as AITipsType } from '@/types';
import { Lightbulb, Heart, Sparkles } from 'lucide-react';

interface AITipsProps {
  tips: AITipsType;
}

export function AITips({ tips }: AITipsProps) {
  const tipSections = [
    { title: 'Lifestyle Tips', icon: Lightbulb, tips: tips.lifestyle },
    { title: 'Posture Tips', icon: Heart, tips: tips.posture },
    { title: 'Motivation', icon: Sparkles, tips: tips.motivation },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Sparkles className="w-6 h-6" />
          AI Tips & Motivation
        </CardTitle>
        <CardDescription>Personalized advice to help you succeed</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {tipSections.map((section, sectionIndex) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: sectionIndex * 0.1 }}
              className="border rounded-lg p-4"
            >
              <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                <section.icon className="w-5 h-5" />
                {section.title}
              </h3>
              <ul className="space-y-2">
                {section.tips.map((tip, tipIndex) => (
                  <motion.li
                    key={tipIndex}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: sectionIndex * 0.1 + tipIndex * 0.05 }}
                    className="flex items-start gap-2 text-sm"
                  >
                    <span className="text-primary mt-1">•</span>
                    <span>{tip}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

