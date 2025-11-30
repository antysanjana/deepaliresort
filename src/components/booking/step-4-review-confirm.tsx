'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { CheckCircle, ChevronLeft, ChevronRight, DollarSign } from 'lucide-react';

interface RoomOption {
  id: string;
  name: string;
  price: number;
  description: string;
  features: string[];
}

interface BookingData {
  checkIn: string;
  checkOut: string;
  adults: number;
  children: number;
  selectedRooms: Record<string, number>;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  specialRequests?: string;
}

interface Step4Props {
  bookingData: BookingData;
  roomOptions: RoomOption[];
  totalAmount: number;
  onPrev: () => void;
}

const stepVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: 20 },
};

export function Step4ReviewConfirm({
  bookingData,
  roomOptions,
  totalAmount,
  onPrev,
}: Step4Props) {
  return (
    <motion.div
      key="step4"
      variants={stepVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="space-y-6"
    >
      <h3 className="text-2xl font-semibold text-gray-900 dark:text-white flex items-center">
        <CheckCircle className="mr-3 h-6 w-6 text-emerald-600" />
        Review Your Booking
      </h3>
      <Card className="p-6 dark:bg-gray-700">
        <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
          Booking Summary
        </h4>
        <div className="space-y-2 text-gray-700 dark:text-gray-300">
          <p>
            <strong>Check-in:</strong> {bookingData.checkIn}
          </p>
          <p>
            <strong>Check-out:</strong> {bookingData.checkOut}
          </p>
          <p>
            <strong>Guests:</strong> {bookingData.adults}{' '}
            Adults, {bookingData.children} Children
          </p>
          <p className="font-bold mt-4 text-gray-900 dark:text-white">
            Selected Rooms:
          </p>
          {Object.keys(bookingData.selectedRooms || {}).length > 0 ? (
            <ul>
              {Object.entries(bookingData.selectedRooms || {}).map(
                ([roomId, quantity]) => {
                  const room = roomOptions.find((r) => r.id === roomId);
                  return (
                    <li key={roomId} className="ml-4">
                      {room?.name} x {quantity} (৳
                      {((room?.price || 0) * (quantity || 0)).toLocaleString()})
                    </li>
                  );
                }
              )}
            </ul>
          ) : (
            <p className="ml-4 italic">No rooms selected.</p>
          )}
          <p className="text-2xl font-bold text-emerald-600 dark:text-emerald-400 mt-6 flex items-center">
            <DollarSign className="mr-2 h-6 w-6" />
            Total Amount: ৳{totalAmount.toLocaleString()}
          </p>
        </div>
      </Card>

      <Card className="p-6 dark:bg-gray-700">
        <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
          Your Contact Information
        </h4>
        <div className="space-y-2 text-gray-700 dark:text-gray-300">
          <p>
            <strong>Name:</strong> {bookingData.firstName}{' '}
            {bookingData.lastName}
          </p>
          <p>
            <strong>Email:</strong> {bookingData.email}
          </p>
          <p>
            <strong>Phone:</strong> {bookingData.phone}
          </p>
          {bookingData.specialRequests && (
            <p>
              <strong>Special Requests:</strong>{' '}
              {bookingData.specialRequests}
            </p>
          )}
        </div>
      </Card>

      <div className="flex justify-between mt-8">
        <Button variant="outline" type="button" onClick={onPrev}>
          <ChevronLeft className="mr-2 h-4 w-4" /> Back
        </Button>
        <Button
          type="submit"
          className="bg-emerald-600 hover:bg-emerald-700 text-white"
        >
          Confirm Booking <ChevronRight className="ml-2 h-4 w-4" />
        </Button>
      </div>
    </motion.div>
  );
} 