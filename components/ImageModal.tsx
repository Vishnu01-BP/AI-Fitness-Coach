'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Loader2 } from 'lucide-react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';

interface ImageModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  imageUrl: string | null;
  isLoading: boolean;
}

export function ImageModal({ isOpen, onClose, title, imageUrl, isLoading }: ImageModalProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-50"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-background rounded-lg max-w-2xl w-full max-h-[90vh] overflow-auto">
              <div className="p-4 border-b flex items-center justify-between">
                <h2 className="text-xl font-semibold">{title}</h2>
                <Button variant="ghost" size="icon" onClick={onClose}>
                  <X className="w-5 h-5" />
                </Button>
              </div>
              <div className="p-4 flex items-center justify-center min-h-[400px]">
                {isLoading ? (
                  <div className="flex flex-col items-center gap-4">
                    <Loader2 className="w-8 h-8 animate-spin text-primary" />
                    <p>Generating image...</p>
                  </div>
                ) : imageUrl ? (
                  <Image
                    src={imageUrl}
                    alt={title}
                    width={600}
                    height={600}
                    className="rounded-lg"
                    unoptimized
                  />
                ) : (
                  <div className="flex flex-col items-center gap-4 text-center p-6">
                    <p className="text-muted-foreground font-medium">
                      Image generation is currently unavailable.
                    </p>
                    <p className="text-sm text-muted-foreground max-w-md">
                      Replicate uses pay-as-you-go pricing. To enable image generation, add credits to your Replicate account.
                    </p>
                    <a 
                      href="https://replicate.com/account/billing" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-sm text-primary hover:underline mt-2"
                    >
                      Add Credits →
                    </a>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

