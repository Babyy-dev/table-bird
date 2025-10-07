'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Search, MapPin, Calendar, Users, Star, CircleCheck as CheckCircle2, Clock, CreditCard, Shield } from 'lucide-react';

const featuredVenues = [
  {
    id: 1,
    name: 'The Golden Spoon',
    location: 'New York, NY',
    cuisine: 'Fine Dining',
    rating: 4.8,
    reviews: 234,
    image: 'https://images.pexels.com/photos/696218/pexels-photo-696218.jpeg?auto=compress&cs=tinysrgb&w=800',
    priceRange: '$$$',
  },
  {
    id: 2,
    name: 'Ocean View Restaurant',
    location: 'Miami, FL',
    cuisine: 'Seafood',
    rating: 4.9,
    reviews: 189,
    image: 'https://images.pexels.com/photos/262047/pexels-photo-262047.jpeg?auto=compress&cs=tinysrgb&w=800',
    priceRange: '$$$$',
  },
  {
    id: 3,
    name: 'Urban Kitchen',
    location: 'Los Angeles, CA',
    cuisine: 'Contemporary',
    rating: 4.7,
    reviews: 312,
    image: 'https://images.pexels.com/photos/1307698/pexels-photo-1307698.jpeg?auto=compress&cs=tinysrgb&w=800',
    priceRange: '$$',
  },
  {
    id: 4,
    name: 'Bella Italia',
    location: 'Chicago, IL',
    cuisine: 'Italian',
    rating: 4.6,
    reviews: 278,
    image: 'https://images.pexels.com/photos/941861/pexels-photo-941861.jpeg?auto=compress&cs=tinysrgb&w=800',
    priceRange: '$$$',
  },
];

export default function CustomerHomePage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDate, setSelectedDate] = useState('');
  const [partySize, setPartySize] = useState('2');

  return (
    <div>
      <section className="relative bg-gradient-to-br from-orange-50 via-red-50 to-pink-50 py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              Discover Premium Dining Experiences
            </h1>
            <p className="text-xl text-gray-600 mb-12">
              Book tables at the finest restaurants with instant confirmation
            </p>

            <Card className="p-6 shadow-xl">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="md:col-span-2">
                  <div className="relative">
                    <Search className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Restaurant, cuisine, or location"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    />
                  </div>
                </div>
                <div>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                    <input
                      type="date"
                      value={selectedDate}
                      onChange={(e) => setSelectedDate(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    />
                  </div>
                </div>
                <div>
                  <div className="relative">
                    <Users className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                    <select
                      value={partySize}
                      onChange={(e) => setPartySize(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent appearance-none"
                    >
                      {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
                        <option key={num} value={num}>
                          {num} {num === 1 ? 'Guest' : 'Guests'}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>
              <Link href="/customer/venues">
                <Button className="w-full mt-4 bg-orange-600 hover:bg-orange-700 py-6 text-lg">
                  Find a Table
                </Button>
              </Link>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <Card className="text-center p-6 border-2 hover:border-orange-500 transition-all">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="h-8 w-8 text-orange-600" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Discover Venues</h3>
              <p className="text-gray-600 text-sm">
                Browse through 500+ premium restaurants
              </p>
            </Card>

            <Card className="text-center p-6 border-2 hover:border-orange-500 transition-all">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="h-8 w-8 text-orange-600" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Book Time Slot</h3>
              <p className="text-gray-600 text-sm">
                Check real-time availability and reserve
              </p>
            </Card>

            <Card className="text-center p-6 border-2 hover:border-orange-500 transition-all">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CreditCard className="h-8 w-8 text-orange-600" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Secure Payment</h3>
              <p className="text-gray-600 text-sm">
                Multiple payment options available
              </p>
            </Card>

            <Card className="text-center p-6 border-2 hover:border-orange-500 transition-all">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="h-8 w-8 text-orange-600" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Instant Confirmation</h3>
              <p className="text-gray-600 text-sm">
                Get QR code and booking details instantly
              </p>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Featured Venues</h2>
              <p className="text-gray-600">Handpicked premium dining experiences</p>
            </div>
            <Link href="/customer/venues">
              <Button variant="outline">View All</Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredVenues.map((venue) => (
              <Link key={venue.id} href={`/customer/venues/${venue.id}`}>
                <Card className="overflow-hidden hover:shadow-xl transition-shadow cursor-pointer">
                  <div className="relative h-48">
                    <Image
                      src={venue.image}
                      alt={venue.name}
                      fill
                      className="object-cover"
                    />
                    <Badge className="absolute top-3 right-3 bg-white text-gray-900">
                      {venue.priceRange}
                    </Badge>
                  </div>
                  <CardContent className="p-4">
                    <h3 className="font-semibold text-lg mb-2">{venue.name}</h3>
                    <div className="flex items-center text-sm text-gray-600 mb-2">
                      <MapPin className="h-4 w-4 mr-1" />
                      {venue.location}
                    </div>
                    <div className="flex items-center justify-between">
                      <Badge variant="secondary">{venue.cuisine}</Badge>
                      <div className="flex items-center text-sm">
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400 mr-1" />
                        <span className="font-medium">{venue.rating}</span>
                        <span className="text-gray-500 ml-1">({venue.reviews})</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gradient-to-r from-orange-600 to-red-600 text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold mb-2">500+</div>
              <div className="text-orange-100">Premium Venues</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">10K+</div>
              <div className="text-orange-100">Happy Customers</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">99.9%</div>
              <div className="text-orange-100">Uptime Guarantee</div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Why Choose RestBook?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="text-center">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="h-10 w-10 text-green-600" />
              </div>
              <h3 className="font-semibold text-xl mb-3">Curated Selection</h3>
              <p className="text-gray-600">
                Only the finest restaurants that meet our quality standards
              </p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-10 w-10 text-blue-600" />
              </div>
              <h3 className="font-semibold text-xl mb-3">Secure Booking</h3>
              <p className="text-gray-600">
                Your data is protected with enterprise-grade security
              </p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="h-10 w-10 text-purple-600" />
              </div>
              <h3 className="font-semibold text-xl mb-3">24/7 Support</h3>
              <p className="text-gray-600">
                Our team is always ready to help with your reservations
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
