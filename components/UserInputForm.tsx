'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { UserData } from '@/types';
import { ChevronRight, ChevronLeft } from 'lucide-react';

const formSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  age: z.number().min(10).max(100),
  gender: z.string().min(1, 'Please select gender'),
  height: z.number().min(100).max(250),
  weight: z.number().min(30).max(300),
  fitnessGoal: z.string().min(1, 'Please select fitness goal'),
  fitnessLevel: z.enum(['Beginner', 'Intermediate', 'Advanced']),
  workoutLocation: z.enum(['Home', 'Gym', 'Outdoor']),
  dietaryPreferences: z.enum(['Veg', 'Non-Veg', 'Vegan', 'Keto']),
  medicalHistory: z.string().optional(),
  stressLevel: z.string().optional(),
});

type FormData = z.infer<typeof formSchema>;

interface UserInputFormProps {
  onSubmit: (data: UserData) => void;
  isLoading?: boolean;
}

const steps = [
  { id: 1, title: 'Personal Info', fields: ['name', 'age', 'gender'] },
  { id: 2, title: 'Body Metrics', fields: ['height', 'weight'] },
  { id: 3, title: 'Fitness Goals', fields: ['fitnessGoal', 'fitnessLevel', 'workoutLocation'] },
  { id: 4, title: 'Diet & Health', fields: ['dietaryPreferences', 'medicalHistory', 'stressLevel'] },
];

export function UserInputForm({ onSubmit, isLoading }: UserInputFormProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const {
    register,
    handleSubmit,
    formState: { errors },
    trigger,
    watch,
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
    mode: 'onChange',
  });

  const nextStep = async () => {
    const fields = steps[currentStep - 1].fields;
    const isValid = await trigger(fields as any);
    if (isValid && currentStep < steps.length) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const onFormSubmit = (data: FormData) => {
    onSubmit(data as UserData);
  };

  const progress = (currentStep / steps.length) * 100;

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle>Create Your Fitness Plan</CardTitle>
        <CardDescription>
          Step {currentStep} of {steps.length}
        </CardDescription>
        <div className="w-full bg-secondary rounded-full h-2 mt-4">
          <motion.div
            className="bg-primary h-2 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onFormSubmit)}>
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              {currentStep === 1 && (
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Name</label>
                    <Input
                      {...register('name')}
                      placeholder="Enter your name"
                      className={errors.name ? 'border-destructive' : ''}
                    />
                    {errors.name && (
                      <p className="text-sm text-destructive mt-1">{errors.name.message}</p>
                    )}
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Age</label>
                    <Input
                      type="number"
                      {...register('age', { valueAsNumber: true })}
                      placeholder="Enter your age"
                      className={errors.age ? 'border-destructive' : ''}
                    />
                    {errors.age && (
                      <p className="text-sm text-destructive mt-1">{errors.age.message}</p>
                    )}
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Gender</label>
                    <select
                      {...register('gender')}
                      className={`flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${errors.gender ? 'border-destructive' : ''}`}
                    >
                      <option value="">Select gender</option>
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Other</option>
                    </select>
                    {errors.gender && (
                      <p className="text-sm text-destructive mt-1">{errors.gender.message}</p>
                    )}
                  </div>
                </div>
              )}

              {currentStep === 2 && (
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Height (cm)</label>
                    <Input
                      type="number"
                      {...register('height', { valueAsNumber: true })}
                      placeholder="Enter height in cm"
                      className={errors.height ? 'border-destructive' : ''}
                    />
                    {errors.height && (
                      <p className="text-sm text-destructive mt-1">{errors.height.message}</p>
                    )}
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Weight (kg)</label>
                    <Input
                      type="number"
                      {...register('weight', { valueAsNumber: true })}
                      placeholder="Enter weight in kg"
                      className={errors.weight ? 'border-destructive' : ''}
                    />
                    {errors.weight && (
                      <p className="text-sm text-destructive mt-1">{errors.weight.message}</p>
                    )}
                  </div>
                </div>
              )}

              {currentStep === 3 && (
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Fitness Goal</label>
                    <select
                      {...register('fitnessGoal')}
                      className={`flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${errors.fitnessGoal ? 'border-destructive' : ''}`}
                    >
                      <option value="">Select fitness goal</option>
                      <option value="Weight Loss">Weight Loss</option>
                      <option value="Muscle Gain">Muscle Gain</option>
                      <option value="Endurance">Endurance</option>
                      <option value="General Fitness">General Fitness</option>
                      <option value="Flexibility">Flexibility</option>
                    </select>
                    {errors.fitnessGoal && (
                      <p className="text-sm text-destructive mt-1">{errors.fitnessGoal.message}</p>
                    )}
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Fitness Level</label>
                    <select
                      {...register('fitnessLevel')}
                      className={`flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${errors.fitnessLevel ? 'border-destructive' : ''}`}
                    >
                      <option value="">Select fitness level</option>
                      <option value="Beginner">Beginner</option>
                      <option value="Intermediate">Intermediate</option>
                      <option value="Advanced">Advanced</option>
                    </select>
                    {errors.fitnessLevel && (
                      <p className="text-sm text-destructive mt-1">{errors.fitnessLevel.message}</p>
                    )}
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Workout Location</label>
                    <select
                      {...register('workoutLocation')}
                      className={`flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${errors.workoutLocation ? 'border-destructive' : ''}`}
                    >
                      <option value="">Select workout location</option>
                      <option value="Home">Home</option>
                      <option value="Gym">Gym</option>
                      <option value="Outdoor">Outdoor</option>
                    </select>
                    {errors.workoutLocation && (
                      <p className="text-sm text-destructive mt-1">{errors.workoutLocation.message}</p>
                    )}
                  </div>
                </div>
              )}

              {currentStep === 4 && (
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Dietary Preferences</label>
                    <select
                      {...register('dietaryPreferences')}
                      className={`flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${errors.dietaryPreferences ? 'border-destructive' : ''}`}
                    >
                      <option value="">Select dietary preference</option>
                      <option value="Veg">Vegetarian</option>
                      <option value="Non-Veg">Non-Vegetarian</option>
                      <option value="Vegan">Vegan</option>
                      <option value="Keto">Keto</option>
                    </select>
                    {errors.dietaryPreferences && (
                      <p className="text-sm text-destructive mt-1">{errors.dietaryPreferences.message}</p>
                    )}
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Medical History (Optional)</label>
                    <Textarea
                      {...register('medicalHistory')}
                      placeholder="Any medical conditions or injuries we should know about?"
                      rows={3}
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Stress Level (Optional)</label>
                    <select
                      {...register('stressLevel')}
                      className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      <option value="">Select stress level</option>
                      <option value="Low">Low</option>
                      <option value="Moderate">Moderate</option>
                      <option value="High">High</option>
                    </select>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          <div className="flex justify-between mt-6">
            <Button
              type="button"
              variant="outline"
              onClick={prevStep}
              disabled={currentStep === 1}
            >
              <ChevronLeft className="w-4 h-4 mr-2" />
              Previous
            </Button>
            {currentStep < steps.length ? (
              <Button type="button" onClick={nextStep}>
                Next
                <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
            ) : (
              <Button type="submit" disabled={isLoading}>
                {isLoading ? 'Generating Plan...' : 'Generate Plan'}
              </Button>
            )}
          </div>
        </form>
      </CardContent>
    </Card>
  );
}

