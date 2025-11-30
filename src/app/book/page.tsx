/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BookingForm, RoomOption } from '@/components/booking/booking-form';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Star,
  Wifi,
  Car,
  Utensils,
  Waves,
} from 'lucide-react';
import * as z from 'zod';

const roomOptions: RoomOption[] = [
  {
    id: 'deluxe',
    name: 'Deluxe Room',
    price: 8000,
    description:
      'Spacious rooms with city views, premium bedding, and modern amenities.',
  },
  {
    id: 'premium',
    name: 'Premium Suite',
    price: 15000,
    description:
      'Luxurious suites with separate living areas, work desk, and premium bathroom amenities.',
  },
  {
    id: 'executive',
    name: 'Executive Suite',
    price: 25000,
    description:
      'Top-floor suites with panoramic views, private balcony, and exclusive concierge service.',
  },
];

export default function BookPage() {
  const onSubmit = (data: z.infer<any>) => {
    console.log('Booking Submitted:', data);
    alert(
      'Booking request submitted successfully! We will contact you shortly.'
    );
    // Optionally reset form or redirect
    // setStep(1);
  };

  return (
    <div className="min-h-screen b transition-colors duration-500 pt-24">
      <Header />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="lg:grid lg:grid-cols-3 gap-6 flex flex-col-reverse">
          {/* Left Sidebar - Booking Information */}
          <div className="lg:col-span-1 space-y-4">
            {/* Resort Information */}
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-primary text-lg">
                  <Star className="h-5 w-5" />
                  Deepali Downtown Resort
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-primary mt-1" />
                  <div>
                    <p className="font-medium text-foreground">Address</p>
                    <p className="text-sm text-muted-foreground">
                      Gazipur, Dhaka, Bangladesh
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Phone className="h-5 w-5 text-primary" />
                  <div>
                    <p className="font-medium text-foreground">Phone</p>
                    <p className="text-sm text-muted-foreground">
                      +880 1XXX-XXXXXX
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Mail className="h-5 w-5 text-primary" />
                  <div>
                    <p className="font-medium text-foreground">Email</p>
                    <p className="text-sm text-muted-foreground">
                      info@deepaliresort.com
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Clock className="h-5 w-5 text-primary" />
                  <div>
                    <p className="font-medium text-foreground">
                      Check-in/Check-out
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Check-in: 2:00 PM | Check-out: 12:00 PM
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Amenities */}
            <Card className="bg-card border-border">
              <CardHeader className="pb-3">
                <CardTitle className="text-foreground text-lg">
                  Resort Amenities
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-3">
                  <div className="flex items-center gap-2">
                    <Wifi className="h-4 w-4 text-primary" />
                    <span className="text-sm text-muted-foreground">
                      Free WiFi
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Car className="h-4 w-4 text-primary" />
                    <span className="text-sm text-muted-foreground">
                      Parking
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Utensils className="h-4 w-4 text-primary" />
                    <span className="text-sm text-muted-foreground">
                      Restaurant
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Waves className="h-4 w-4 text-primary" />
                    <span className="text-sm text-muted-foreground">Spa</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Booking Policies */}
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-foreground text-lg">
                  Booking Policies
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="flex items-start gap-2">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-sm text-muted-foreground">
                    Free cancellation up to 24 hours before check-in
                  </p>
                </div>
                <div className="flex items-start gap-2">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-sm text-muted-foreground">
                    No smoking in rooms
                  </p>
                </div>
                <div className="flex items-start gap-2">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-sm text-muted-foreground">
                    Pets not allowed
                  </p>
                </div>
                <div className="flex items-start gap-2">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-sm text-muted-foreground">
                    Valid ID required at check-in
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Special Offers */}
          </div>

          {/* Right Side - Booking Form */}
          <div className="lg:col-span-2 space-y-4">
            <Card className="bg-primary-gradient text-white border-0">
              <CardHeader>
                <CardTitle className="text-white text-lg">
                  Special Offers
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="bg-white/10 rounded-lg p-3">
                    <p className="font-medium">Weekend Package</p>
                    <p className="text-sm opacity-90">
                      15% off for 2+ night stays
                    </p>
                  </div>
                  <div className="bg-white/10 rounded-lg p-3">
                    <p className="font-medium">Early Bird</p>
                    <p className="text-sm opacity-90">
                      10% off when booking 30+ days ahead
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-foreground text-lg">
                  Book Your Stay
                </CardTitle>
              </CardHeader>
              <CardContent>
                <BookingForm roomOptions={roomOptions} onSubmit={onSubmit} />
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
