'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { WorkoutPlan as WorkoutPlanType } from '@/types';
import { Dumbbell, Clock, Repeat } from 'lucide-react';
import Image from 'next/image';

interface WorkoutPlanProps {
  plan: WorkoutPlanType;
  onExerciseClick?: (exerciseName: string) => void;
}

export function WorkoutPlan({ plan, onExerciseClick }: WorkoutPlanProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Dumbbell className="w-6 h-6" />
          Workout Plan
        </CardTitle>
        {plan.summary && (
          <CardDescription>{plan.summary}</CardDescription>
        )}
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {plan.plan.map((day, dayIndex) => (
            <motion.div
              key={day.day}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: dayIndex * 0.1 }}
              className="border rounded-lg p-4"
            >
              <h3 className="text-lg font-semibold mb-3">{day.day}</h3>
              {day.duration && (
                <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
                  <Clock className="w-4 h-4" />
                  Duration: {day.duration}
                </div>
              )}
              <div className="space-y-3">
                {day.exercises.map((exercise, exerciseIndex) => (
                  <motion.div
                    key={exerciseIndex}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: dayIndex * 0.1 + exerciseIndex * 0.05 }}
                    className="p-3 bg-secondary/50 rounded-lg hover:bg-secondary transition-colors cursor-pointer"
                    onClick={() => onExerciseClick?.(exercise.name)}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h4 className="font-medium text-primary">{exercise.name}</h4>
                        {exercise.description && (
                          <p className="text-sm text-muted-foreground mt-1">
                            {exercise.description}
                          </p>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-4 mt-2 text-sm">
                      <div className="flex items-center gap-1">
                        <Repeat className="w-4 h-4" />
                        <span>{exercise.sets} sets × {exercise.reps} reps</span>
                      </div>
                      <div className="flex items-center gap-1 text-muted-foreground">
                        <Clock className="w-4 h-4" />
                        <span>Rest: {exercise.restTime}</span>
                      </div>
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

