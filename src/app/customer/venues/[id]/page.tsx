'use client';

import { useState } from 'react';
import { use } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { MapPin, Star, Clock, Phone, Mail, Calendar, Users, CircleCheck as CheckCircle2 } from 'lucide-react';

const venueDetails: Record<string, any> = {
  '1': {
    id: 1,
    name: 'The Golden Spoon',
    location: '123 Main St, New York, NY 10001',
    cuisine: 'Fine Dining',
    rating: 4.8,
    reviews: 234,
    image: 'https://images.pexels.com/photos/696218/pexels-photo-696218.jpeg?auto=compress&cs=tinysrgb&w=1200',
    priceRange: '$$$',
    phone: '+1 (212) 555-0123',
    email: 'info@goldenspoon.com',
    hours: 'Mon-Sun: 5:00 PM - 11:00 PM',
    description: 'Experience culinary excellence at The Golden Spoon, where every dish is a masterpiece. Our award-winning chefs create innovative fine dining experiences using locally sourced ingredients.',
    amenities: ['Fine Dining', 'Private Events', 'Wine Cellar', 'Valet Parking', 'Outdoor Seating'],
    menu: [
      { name: 'Appetizers', items: ['Oysters Rockefeller', 'Truffle Risotto', 'Foie Gras'] },
      { name: 'Main Courses', items: ['Wagyu Steak', 'Sea Bass', 'Duck Confit'] },
      { name: 'Desserts', items: ['Crème Brûlée', 'Chocolate Soufflé', 'Tiramisu'] },
    ],
    gallery: [
      'https://images.pexels.com/photos/696218/pexels-photo-696218.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/262047/pexels-photo-262047.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1307698/pexels-photo-1307698.jpeg?auto=compress&cs=tinysrgb&w=800',
    ],
  },
};

export default function VenueDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const venue = venueDetails[id] || venueDetails['1'];

  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [partySize, setPartySize] = useState('2');

  const timeSlots = [
    '5:00 PM', '5:30 PM', '6:00 PM', '6:30 PM',
    '7:00 PM', '7:30 PM', '8:00 PM', '8:30 PM',
    '9:00 PM', '9:30 PM', '10:00 PM', '10:30 PM',
  ];

  const handleBooking = () => {
    if (selectedDate && selectedTime && partySize) {
      router.push(
        `/customer/booking/confirm?venueId=${id}&date=${selectedDate}&time=${selectedTime}&guests=${partySize}`
      );
    }
  };

  const reviews = [
    {
      id: 1,
      author: 'John D.',
      rating: 5,
      date: '2 weeks ago',
      comment: 'Absolutely amazing experience! The food was exceptional and the service was impeccable.',
    },
    {
      id: 2,
      author: 'Sarah M.',
      rating: 5,
      date: '1 month ago',
      comment: 'Best fine dining experience in the city. Every course was perfectly executed.',
    },
    {
      id: 3,
      author: 'Michael R.',
      rating: 4,
      date: '1 month ago',
      comment: 'Great ambiance and delicious food. Slightly pricey but worth it for special occasions.',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="relative h-96">
        <Image
          src={venue.image}
          alt={venue.name}
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 text-white p-8">
          <div className="container mx-auto">
            <div className="flex items-center gap-2 mb-2">
              <Badge className="bg-white text-gray-900">{venue.cuisine}</Badge>
              <Badge className="bg-white text-gray-900">{venue.priceRange}</Badge>
            </div>
            <h1 className="text-4xl font-bold mb-2">{venue.name}</h1>
            <div className="flex items-center gap-4 text-sm">
              <div className="flex items-center">
                <Star className="h-4 w-4 fill-yellow-400 text-yellow-400 mr-1" />
                <span className="font-medium">{venue.rating}</span>
                <span className="ml-1">({venue.reviews} reviews)</span>
              </div>
              <div className="flex items-center">
                <MapPin className="h-4 w-4 mr-1" />
                {venue.location}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <Tabs defaultValue="about" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="about">About</TabsTrigger>
                <TabsTrigger value="menu">Menu</TabsTrigger>
                <TabsTrigger value="reviews">Reviews</TabsTrigger>
              </TabsList>

              <TabsContent value="about" className="mt-6">
                <Card>
                  <CardContent className="p-6">
                    <h2 className="text-2xl font-bold mb-4">About</h2>
                    <p className="text-gray-600 mb-6">{venue.description}</p>

                    <h3 className="font-semibold text-lg mb-3">Amenities</h3>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {venue.amenities.map((amenity: string) => (
                        <Badge key={amenity} variant="secondary">
                          <CheckCircle2 className="h-3 w-3 mr-1" />
                          {amenity}
                        </Badge>
                      ))}
                    </div>

                    <h3 className="font-semibold text-lg mb-3">Contact Information</h3>
                    <div className="space-y-3">
                      <div className="flex items-center text-gray-600">
                        <Phone className="h-5 w-5 mr-3" />
                        {venue.phone}
                      </div>
                      <div className="flex items-center text-gray-600">
                        <Mail className="h-5 w-5 mr-3" />
                        {venue.email}
                      </div>
                      <div className="flex items-center text-gray-600">
                        <Clock className="h-5 w-5 mr-3" />
                        {venue.hours}
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="mt-6">
                  <CardContent className="p-6">
                    <h2 className="text-2xl font-bold mb-4">Gallery</h2>
                    <div className="grid grid-cols-3 gap-4">
                      {venue.gallery.map((img: string, idx: number) => (
                        <div key={idx} className="relative h-40 rounded-lg overflow-hidden">
                          <Image src={img} alt={`Gallery ${idx + 1}`} fill className="object-cover" />
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="menu" className="mt-6">
                <Card>
                  <CardContent className="p-6">
                    <h2 className="text-2xl font-bold mb-6">Menu</h2>
                    {venue.menu.map((section: any) => (
                      <div key={section.name} className="mb-6">
                        <h3 className="font-semibold text-lg mb-3">{section.name}</h3>
                        <ul className="space-y-2">
                          {section.items.map((item: string) => (
                            <li key={item} className="flex items-center text-gray-600">
                              <CheckCircle2 className="h-4 w-4 text-green-500 mr-2" />
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="reviews" className="mt-6">
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-6">
                      <h2 className="text-2xl font-bold">Reviews</h2>
                      <div className="flex items-center">
                        <Star className="h-5 w-5 fill-yellow-400 text-yellow-400 mr-1" />
                        <span className="font-bold text-xl">{venue.rating}</span>
                        <span className="text-gray-500 ml-1">({venue.reviews})</span>
                      </div>
                    </div>

                    <div className="space-y-6">
                      {reviews.map((review) => (
                        <div key={review.id} className="border-b pb-4 last:border-b-0">
                          <div className="flex items-center justify-between mb-2">
                            <div>
                              <p className="font-semibold">{review.author}</p>
                              <p className="text-sm text-gray-500">{review.date}</p>
                            </div>
                            <div className="flex items-center">
                              {[...Array(review.rating)].map((_, i) => (
                                <Star
                                  key={i}
                                  className="h-4 w-4 fill-yellow-400 text-yellow-400"
                                />
                              ))}
                            </div>
                          </div>
                          <p className="text-gray-600">{review.comment}</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>

          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardContent className="p-6">
                <h2 className="text-2xl font-bold mb-6">Make a Reservation</h2>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Date</label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                      <input
                        type="date"
                        value={selectedDate}
                        onChange={(e) => setSelectedDate(e.target.value)}
                        min={new Date().toISOString().split('T')[0]}
                        className="w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Party Size</label>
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

                  {selectedDate && (
                    <div>
                      <label className="block text-sm font-medium mb-2">Available Times</label>
                      <div className="grid grid-cols-2 gap-2 max-h-64 overflow-y-auto">
                        {timeSlots.map((time) => (
                          <Button
                            key={time}
                            variant={selectedTime === time ? 'default' : 'outline'}
                            size="sm"
                            onClick={() => setSelectedTime(time)}
                            className={selectedTime === time ? 'bg-orange-600 hover:bg-orange-700' : ''}
                          >
                            {time}
                          </Button>
                        ))}
                      </div>
                    </div>
                  )}

                  <Button
                    onClick={handleBooking}
                    disabled={!selectedDate || !selectedTime}
                    className="w-full bg-orange-600 hover:bg-orange-700 py-6 text-lg"
                  >
                    Continue to Book
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
