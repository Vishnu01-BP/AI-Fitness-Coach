'use client';

import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Volume2, Pause, Play } from 'lucide-react';
import { WorkoutPlan as WorkoutPlanType, DietPlan as DietPlanType } from '@/types';

interface VoicePlayerProps {
  workoutPlan?: WorkoutPlanType;
  dietPlan?: DietPlanType;
}

export function VoicePlayer({ workoutPlan, dietPlan }: VoicePlayerProps) {
  const [selectedSection, setSelectedSection] = useState<'workout' | 'diet'>('workout');
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const formatPlanForSpeech = (): string => {
    if (selectedSection === 'workout' && workoutPlan) {
      let text = 'Your Workout Plan. ';
      workoutPlan.plan.forEach((day) => {
        text += `${day.day}. `;
        day.exercises.forEach((exercise) => {
          text += `${exercise.name}. ${exercise.sets} sets of ${exercise.reps} reps. Rest for ${exercise.restTime}. `;
        });
      });
      return text;
    } else if (selectedSection === 'diet' && dietPlan) {
      let text = 'Your Diet Plan. ';
      text += `Breakfast: ${dietPlan.breakfast.map(m => m.name).join(', ')}. `;
      text += `Lunch: ${dietPlan.lunch.map(m => m.name).join(', ')}. `;
      text += `Dinner: ${dietPlan.dinner.map(m => m.name).join(', ')}. `;
      text += `Snacks: ${dietPlan.snacks.map(m => m.name).join(', ')}. `;
      return text;
    }
    return '';
  };

  const handlePlay = async () => {
    if (isPlaying && audioRef.current) {
      audioRef.current.pause();
      setIsPlaying(false);
      return;
    }

    setIsLoading(true);
    try {
      const text = formatPlanForSpeech();
      if (!text) return;

      const response = await fetch('/api/voice', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text }),
      });

      if (!response.ok) throw new Error('Failed to generate speech');

      const blob = await response.blob();
      const audioUrl = URL.createObjectURL(blob);

      if (audioRef.current) {
        audioRef.current.src = audioUrl;
        audioRef.current.play();
        setIsPlaying(true);
      }
    } catch (error) {
      console.error('Error playing audio:', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const audio = audioRef.current;
    if (audio) {
      audio.addEventListener('ended', () => setIsPlaying(false));
      return () => {
        audio.removeEventListener('ended', () => setIsPlaying(false));
      };
    }
  }, []);

  return (
    <div className="flex items-center gap-4 p-4 border rounded-lg bg-card">
      <Volume2 className="w-5 h-5" />
      <select
        value={selectedSection}
        onChange={(e) => {
          setSelectedSection(e.target.value as 'workout' | 'diet');
          if (isPlaying && audioRef.current) {
            audioRef.current.pause();
            setIsPlaying(false);
          }
        }}
        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
      >
        <option value="workout">Workout Plan</option>
        <option value="diet">Diet Plan</option>
      </select>
      <Button
        onClick={handlePlay}
        disabled={isLoading || (!workoutPlan && !dietPlan)}
        variant="outline"
      >
        {isLoading ? (
          'Loading...'
        ) : isPlaying ? (
          <>
            <Pause className="w-4 h-4 mr-2" />
            Pause
          </>
        ) : (
          <>
            <Play className="w-4 h-4 mr-2" />
            Read My Plan
          </>
        )}
      </Button>
      <audio ref={audioRef} />
    </div>
  );
}

