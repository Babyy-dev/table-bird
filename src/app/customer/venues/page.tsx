'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Search, MapPin, Star, SlidersHorizontal } from 'lucide-react';

const venues = [
  {
    id: 1,
    name: 'The Golden Spoon',
    location: 'New York, NY',
    cuisine: 'Fine Dining',
    rating: 4.8,
    reviews: 234,
    image: 'https://images.pexels.com/photos/696218/pexels-photo-696218.jpeg?auto=compress&cs=tinysrgb&w=800',
    priceRange: '$$$',
    openNow: true,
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
    openNow: true,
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
    openNow: false,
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
    openNow: true,
  },
  {
    id: 5,
    name: 'Sakura Sushi Bar',
    location: 'San Francisco, CA',
    cuisine: 'Japanese',
    rating: 4.9,
    reviews: 445,
    image: 'https://images.pexels.com/photos/2788792/pexels-photo-2788792.jpeg?auto=compress&cs=tinysrgb&w=800',
    priceRange: '$$$$',
    openNow: true,
  },
  {
    id: 6,
    name: 'Le Petit Bistro',
    location: 'Boston, MA',
    cuisine: 'French',
    rating: 4.7,
    reviews: 156,
    image: 'https://images.pexels.com/photos/67468/pexels-photo-67468.jpeg?auto=compress&cs=tinysrgb&w=800',
    priceRange: '$$$',
    openNow: false,
  },
  {
    id: 7,
    name: 'Spice Route',
    location: 'Austin, TX',
    cuisine: 'Indian',
    rating: 4.5,
    reviews: 201,
    image: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=800',
    priceRange: '$$',
    openNow: true,
  },
  {
    id: 8,
    name: 'The Steakhouse',
    location: 'Dallas, TX',
    cuisine: 'Steakhouse',
    rating: 4.8,
    reviews: 389,
    image: 'https://images.pexels.com/photos/776538/pexels-photo-776538.jpeg?auto=compress&cs=tinysrgb&w=800',
    priceRange: '$$$$',
    openNow: true,
  },
];

const cuisineTypes = ['All', 'Fine Dining', 'Italian', 'Seafood', 'Japanese', 'French', 'Indian', 'Steakhouse', 'Contemporary'];

export default function VenuesPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCuisine, setSelectedCuisine] = useState('All');
  const [showFilters, setShowFilters] = useState(false);

  const filteredVenues = venues.filter((venue) => {
    const matchesSearch = venue.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      venue.location.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCuisine = selectedCuisine === 'All' || venue.cuisine === selectedCuisine;
    return matchesSearch && matchesCuisine;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b sticky top-16 z-40">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search restaurants or locations..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                />
              </div>
            </div>
            <Button
              variant="outline"
              onClick={() => setShowFilters(!showFilters)}
              className="md:w-auto"
            >
              <SlidersHorizontal className="h-4 w-4 mr-2" />
              Filters
            </Button>
          </div>

          {showFilters && (
            <div className="mt-4 pt-4 border-t">
              <h3 className="font-semibold mb-3">Cuisine Type</h3>
              <div className="flex flex-wrap gap-2">
                {cuisineTypes.map((cuisine) => (
                  <Button
                    key={cuisine}
                    variant={selectedCuisine === cuisine ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setSelectedCuisine(cuisine)}
                    className={selectedCuisine === cuisine ? 'bg-orange-600 hover:bg-orange-700' : ''}
                  >
                    {cuisine}
                  </Button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-gray-900">
            {filteredVenues.length} Restaurants Found
          </h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredVenues.map((venue) => (
            <Link key={venue.id} href={`/customer/venues/${venue.id}`}>
              <Card className="overflow-hidden hover:shadow-xl transition-all cursor-pointer h-full">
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
                  {venue.openNow && (
                    <Badge className="absolute top-3 left-3 bg-green-500">
                      Open Now
                    </Badge>
                  )}
                </div>
                <CardContent className="p-4">
                  <h3 className="font-semibold text-lg mb-2 line-clamp-1">{venue.name}</h3>
                  <div className="flex items-center text-sm text-gray-600 mb-2">
                    <MapPin className="h-4 w-4 mr-1 flex-shrink-0" />
                    <span className="line-clamp-1">{venue.location}</span>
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

        {filteredVenues.length === 0 && (
          <div className="text-center py-16">
            <p className="text-gray-500 text-lg">No venues found matching your criteria</p>
            <Button
              onClick={() => {
                setSearchQuery('');
                setSelectedCuisine('All');
              }}
              className="mt-4"
              variant="outline"
            >
              Clear Filters
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
