'use client';

import { Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CircleCheck as CheckCircle2, Calendar, Users, Clock, MapPin, Download, Mail } from 'lucide-react';

function BookingSuccessContent() {
  const searchParams = useSearchParams();

  const venueId = searchParams.get('venueId');
  const date = searchParams.get('date');
  const time = searchParams.get('time');
  const guests = searchParams.get('guests');

  const venueNames: Record<string, string> = {
    '1': 'The Golden Spoon',
    '2': 'Ocean View Restaurant',
    '3': 'Urban Kitchen',
  };

  const venueName = venueNames[venueId || '1'] || 'The Golden Spoon';
  const bookingId = `BK${Math.random().toString(36).substr(2, 9).toUpperCase()}`;

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4 max-w-3xl">
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle2 className="h-12 w-12 text-green-600" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Booking Confirmed!</h1>
          <p className="text-gray-600">
            Your reservation has been confirmed. We've sent confirmation details to your email.
          </p>
        </div>

        <Card className="mb-6">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold">Booking Details</h2>
              <span className="text-sm text-gray-500">Booking ID: {bookingId}</span>
            </div>

            <div className="space-y-4">
              <div className="flex items-start">
                <MapPin className="h-5 w-5 text-gray-400 mr-3 mt-1" />
                <div>
                  <p className="font-medium">{venueName}</p>
                  <p className="text-sm text-gray-600">123 Main St, New York, NY</p>
                </div>
              </div>
              <div className="flex items-center">
                <Calendar className="h-5 w-5 text-gray-400 mr-3" />
                <div>
                  <p className="font-medium">
                    {new Date(date || '').toLocaleDateString('en-US', {
                      weekday: 'long',
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </p>
                </div>
              </div>
              <div className="flex items-center">
                <Clock className="h-5 w-5 text-gray-400 mr-3" />
                <p className="font-medium">{time}</p>
              </div>
              <div className="flex items-center">
                <Users className="h-5 w-5 text-gray-400 mr-3" />
                <p className="font-medium">
                  {guests} {guests === '1' ? 'Guest' : 'Guests'}
                </p>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t">
              <div className="bg-gray-50 rounded-lg p-6 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-48 h-48 bg-white border-4 border-gray-200 rounded-lg flex items-center justify-center mb-3">
                    <div className="text-6xl">QR</div>
                  </div>
                  <p className="text-sm text-gray-600">Show this QR code at the restaurant</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <Button variant="outline" className="w-full py-6">
            <Download className="h-5 w-5 mr-2" />
            Download Confirmation
          </Button>
          <Button variant="outline" className="w-full py-6">
            <Mail className="h-5 w-5 mr-2" />
            Email Confirmation
          </Button>
        </div>

        <Card className="bg-blue-50 border-blue-200">
          <CardContent className="p-6">
            <h3 className="font-semibold mb-2">Important Information</h3>
            <ul className="space-y-2 text-sm text-gray-700">
              <li className="flex items-start">
                <CheckCircle2 className="h-4 w-4 text-blue-600 mr-2 flex-shrink-0 mt-0.5" />
                <span>Please arrive 10 minutes before your reservation time</span>
              </li>
              <li className="flex items-start">
                <CheckCircle2 className="h-4 w-4 text-blue-600 mr-2 flex-shrink-0 mt-0.5" />
                <span>Free cancellation available up to 24 hours before</span>
              </li>
              <li className="flex items-start">
                <CheckCircle2 className="h-4 w-4 text-blue-600 mr-2 flex-shrink-0 mt-0.5" />
                <span>Dress code: Smart casual</span>
              </li>
            </ul>
          </CardContent>
        </Card>

        <div className="mt-8 text-center space-y-4">
          <Link href="/customer/bookings">
            <Button className="bg-orange-600 hover:bg-orange-700 px-8">View My Bookings</Button>
          </Link>
          <div>
            <Link href="/customer" className="text-orange-600 hover:underline">
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function BookingSuccessPage() {
  return (
    <Suspense fallback={<div className="flex items-center justify-center min-h-screen">Loading...</div>}>
      <BookingSuccessContent />
    </Suspense>
  );
}
