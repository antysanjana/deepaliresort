'use client';

import { CheckCircle } from 'lucide-react';

interface BookingProgressProps {
  currentStep: number;
}

export function BookingProgress({ currentStep }: BookingProgressProps) {
  return (
    <div className="flex items-center justify-center mt-6 space-x-2">
      {[1, 2, 3, 4].map((s) => (
        <div key={s} className="relative flex items-center">
          <div
            className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-white transition-colors duration-300 ${
              currentStep > s
                ? 'bg-emerald-600'
                : currentStep === s
                ? 'bg-emerald-500 ring-2 ring-emerald-300 dark:ring-emerald-700'
                : 'bg-gray-300 dark:bg-gray-600'
            }`}
          >
            {currentStep > s ? <CheckCircle className="h-5 w-5" /> : s}
          </div>
          {s < 4 && (
            <div
              className={`h-1 w-16 mx-2 transition-colors duration-300 ${
                currentStep > s
                  ? 'bg-emerald-600'
                  : 'bg-gray-300 dark:bg-gray-600'
              }`}
            />
          )}
        </div>
      ))}
    </div>
  );
} 