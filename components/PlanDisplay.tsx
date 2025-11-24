'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { WorkoutPlan } from './WorkoutPlan';
import { DietPlan } from './DietPlan';
import { AITips } from './AITips';
import { VoicePlayer } from './VoicePlayer';
import { ImageModal } from './ImageModal';
import { Button } from '@/components/ui/button';
import { FitnessPlan } from '@/types';
import { Download, RefreshCw, Save } from 'lucide-react';
import { exportPlanToPDF } from '@/lib/pdf-export';
import { savePlan } from '@/lib/plan-storage';
import { useToast } from '@/components/ToastProvider';
import { FreeTierNotice } from '@/components/FreeTierNotice';

interface PlanDisplayProps {
  plan: FitnessPlan;
  onRegenerate?: () => void;
  isRegenerating?: boolean;
}

export function PlanDisplay({ plan, onRegenerate, isRegenerating }: PlanDisplayProps) {
  const [selectedItem, setSelectedItem] = useState<{ name: string; type: 'exercise' | 'meal' } | null>(null);
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [isImageLoading, setIsImageLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const { showToast } = useToast();

  const handleItemClick = async (name: string, type: 'exercise' | 'meal') => {
    setSelectedItem({ name, type });
    setIsImageLoading(true);
    setImageUrl(null);

    try {
      const response = await fetch('/api/image', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, type }),
      });

      if (response.ok) {
        const data = await response.json();
        setImageUrl(data.imageUrl);
      }
    } catch (error) {
      console.error('Error generating image:', error);
    } finally {
      setIsImageLoading(false);
    }
  };

  const handleExportPDF = async () => {
    try {
      await exportPlanToPDF(plan, 'plan-content');
      showToast('PDF exported successfully!', 'success');
    } catch (error) {
      console.error('Error exporting PDF:', error);
      showToast('Failed to export PDF. Please try again.', 'error');
    }
  };

  const handleSave = async () => {
    setIsSaving(true);
    try {
      const planId = await savePlan(plan);
      if (planId) {
        showToast('Plan saved successfully!', 'success');
      } else {
        showToast('Failed to save plan. Please try again.', 'error');
      }
    } catch (error) {
      console.error('Error saving plan:', error);
      showToast('Failed to save plan. Please try again.', 'error');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="space-y-6" id="plan-content">
      <div className="flex flex-wrap gap-4 justify-between items-center">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-3xl font-bold"
        >
          Your Personalized Fitness Plan
        </motion.h1>
        <div className="flex gap-2">
          <Button variant="outline" onClick={handleSave} disabled={isSaving}>
            <Save className="w-4 h-4 mr-2" />
            {isSaving ? 'Saving...' : 'Save Plan'}
          </Button>
          <Button variant="outline" onClick={handleExportPDF}>
            <Download className="w-4 h-4 mr-2" />
            Export PDF
          </Button>
          {onRegenerate && (
            <Button onClick={onRegenerate} disabled={isRegenerating}>
              <RefreshCw className={`w-4 h-4 mr-2 ${isRegenerating ? 'animate-spin' : ''}`} />
              {isRegenerating ? 'Regenerating...' : 'Regenerate'}
            </Button>
          )}
        </div>
      </div>

      <VoicePlayer workoutPlan={plan.workoutPlan} dietPlan={plan.dietPlan} />

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        <WorkoutPlan
          plan={plan.workoutPlan}
          onExerciseClick={(name) => handleItemClick(name, 'exercise')}
        />
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        <DietPlan
          plan={plan.dietPlan}
          onMealClick={(name) => handleItemClick(name, 'meal')}
        />
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
      >
        <AITips tips={plan.tips} />
      </motion.div>

      <ImageModal
        isOpen={!!selectedItem}
        onClose={() => {
          setSelectedItem(null);
          setImageUrl(null);
        }}
        title={selectedItem?.name || ''}
        imageUrl={imageUrl}
        isLoading={isImageLoading}
      />

      {isRegenerating && <FreeTierNotice variant="loading" />}
      <FreeTierNotice />
    </div>
  );
}

