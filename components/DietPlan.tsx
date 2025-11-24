'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { DietPlan as DietPlanType } from '@/types';
import { UtensilsCrossed, Apple } from 'lucide-react';

interface DietPlanProps {
  plan: DietPlanType;
  onMealClick?: (mealName: string) => void;
}

export function DietPlan({ plan, onMealClick }: DietPlanProps) {
  const mealSections = [
    { title: 'Breakfast', icon: Apple, meals: plan.breakfast },
    { title: 'Lunch', icon: UtensilsCrossed, meals: plan.lunch },
    { title: 'Dinner', icon: UtensilsCrossed, meals: plan.dinner },
    { title: 'Snacks', icon: Apple, meals: plan.snacks },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <UtensilsCrossed className="w-6 h-6" />
          Diet Plan
        </CardTitle>
        {plan.summary && (
          <CardDescription>{plan.summary}</CardDescription>
        )}
        {plan.dailyCalories && (
          <CardDescription>
            Daily Calories: <span className="font-semibold">{plan.dailyCalories} kcal</span>
          </CardDescription>
        )}
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {mealSections.map((section, sectionIndex) => (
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
              <div className="space-y-3">
                {section.meals.map((meal, mealIndex) => (
                  <motion.div
                    key={mealIndex}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: sectionIndex * 0.1 + mealIndex * 0.05 }}
                    className="p-3 bg-secondary/50 rounded-lg hover:bg-secondary transition-colors cursor-pointer"
                    onClick={() => onMealClick?.(meal.name)}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h4 className="font-medium text-primary">{meal.name}</h4>
                        {meal.description && (
                          <p className="text-sm text-muted-foreground mt-1">
                            {meal.description}
                          </p>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-4 mt-2 text-sm">
                      <span className="text-muted-foreground">Portion: {meal.portion}</span>
                      {meal.calories && (
                        <span className="text-muted-foreground">
                          {meal.calories} kcal
                        </span>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

