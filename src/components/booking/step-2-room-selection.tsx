/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Bed, ChevronLeft, ChevronRight } from 'lucide-react';
import { Control, FieldErrors } from 'react-hook-form';

interface RoomOption {
  id: string;
  name: string;
  price: number;
  description: string;
  features: string[];
}

interface Step2Props {
  control: Control<any>;
  roomOptions: RoomOption[];
  selectedRooms: Record<string, number>;
  errors: FieldErrors<any>;
  onQuantityChange: (roomId: string, change: number) => void;
  onNext: () => void;
  onPrev: () => void;
}

const stepVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: 20 },
};

export function Step2RoomSelection({
  roomOptions,
  selectedRooms,
  errors,
  onQuantityChange,
  onNext,
  onPrev,
}: Step2Props) {
  return (
    <motion.div
      key="step2"
      variants={stepVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="space-y-6"
    >
      <h3 className="text-2xl font-semibold text-gray-900 dark:text-white flex items-center">
        <Bed className="mr-3 h-6 w-6 text-emerald-600" />
        Choose Your Room Type
      </h3>
      <div className="grid grid-cols-1 gap-6">
        {roomOptions.map((room) => (
          <Card key={room.id} className="p-6 dark:bg-gray-700">
            <div className="flex justify-between items-start mb-3">
              <h4 className="text-xl font-bold text-gray-900 dark:text-white">
                {room.name}
              </h4>
              <span className="text-xl font-bold text-emerald-600 dark:text-emerald-400">
                ৳{room.price.toLocaleString()}/night
              </span>
            </div>
            <p className="text-gray-600 dark:text-gray-300 mb-3">
              {room.description}
            </p>
            <div className="flex flex-wrap gap-2 mb-4">
              {room.features.map((feature, idx) => (
                <Badge
                  key={idx}
                  variant="secondary"
                  className="bg-emerald-100 dark:bg-emerald-900 text-emerald-800 dark:text-emerald-200"
                >
                  {feature}
                </Badge>
              ))}
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Button
                  variant="outline"
                  size="icon"
                  type="button"
                  onClick={() => onQuantityChange(room.id, -1)}
                  disabled={
                    !selectedRooms?.[room.id] ||
                    selectedRooms[room.id] === 0
                  }
                >
                  -
                </Button>
                <span className="font-semibold text-lg w-8 text-center">
                  {selectedRooms?.[room.id] || 0}
                </span>
                <Button
                  variant="outline"
                  size="icon"
                  type="button"
                  onClick={() => onQuantityChange(room.id, 1)}
                >
                  +
                </Button>
              </div>
              <span className="text-lg font-semibold text-gray-900 dark:text-white">
                Subtotal: ৳
                {(
                  room.price * (selectedRooms?.[room.id] || 0)
                ).toLocaleString()}
              </span>
            </div>
          </Card>
        ))}
      </div>
      {errors.selectedRooms && (
        <p className="text-sm font-medium text-destructive">
          {typeof errors.selectedRooms?.message === 'string' 
            ? errors.selectedRooms.message 
            : 'Please select at least one room.'}
        </p>
      )}
      <div className="flex justify-between mt-8">
        <Button variant="outline" type="button" onClick={onPrev}>
          <ChevronLeft className="mr-2 h-4 w-4" /> Back
        </Button>
        <Button type="button" onClick={onNext}>
          Next <ChevronRight className="ml-2 h-4 w-4" />
        </Button>
      </div>
    </motion.div>
  );
} 