'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Calendar, Users, DollarSign, TrendingUp, Clock, CircleCheck as CheckCircle2, Circle as XCircle } from 'lucide-react';

const stats = [
  {
    name: 'Today\'s Bookings',
    value: '24',
    change: '+12%',
    icon: Calendar,
    color: 'text-blue-600',
    bgColor: 'bg-blue-100',
  },
  {
    name: 'Total Customers',
    value: '1,284',
    change: '+8%',
    icon: Users,
    color: 'text-green-600',
    bgColor: 'bg-green-100',
  },
  {
    name: 'Revenue (Month)',
    value: '$12,458',
    change: '+23%',
    icon: DollarSign,
    color: 'text-orange-600',
    bgColor: 'bg-orange-100',
  },
  {
    name: 'Avg Rating',
    value: '4.8',
    change: '+0.2',
    icon: TrendingUp,
    color: 'text-purple-600',
    bgColor: 'bg-purple-100',
  },
];

const recentBookings = [
  {
    id: 'BK12345',
    customerName: 'John Smith',
    guests: 4,
    time: '7:00 PM',
    date: 'Today',
    status: 'confirmed',
  },
  {
    id: 'BK12346',
    customerName: 'Sarah Johnson',
    guests: 2,
    time: '7:30 PM',
    date: 'Today',
    status: 'confirmed',
  },
  {
    id: 'BK12347',
    customerName: 'Michael Brown',
    guests: 6,
    time: '8:00 PM',
    date: 'Today',
    status: 'pending',
  },
  {
    id: 'BK12348',
    customerName: 'Emily Davis',
    guests: 3,
    time: '8:30 PM',
    date: 'Tomorrow',
    status: 'confirmed',
  },
  {
    id: 'BK12349',
    customerName: 'David Wilson',
    guests: 2,
    time: '6:00 PM',
    date: 'Today',
    status: 'cancelled',
  },
];

const upcomingEvents = [
  {
    title: 'Valentine\'s Day Special',
    date: 'Feb 14, 2025',
    bookings: 42,
  },
  {
    title: 'Wine Tasting Event',
    date: 'Feb 20, 2025',
    bookings: 28,
  },
];

export default function BusinessDashboard() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard</h1>
        <p className="text-gray-600">Welcome back! Here's what's happening with your venue today.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.name}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-12 h-12 rounded-lg ${stat.bgColor} flex items-center justify-center`}>
                    <Icon className={`h-6 w-6 ${stat.color}`} />
                  </div>
                  <Badge className="bg-green-100 text-green-800">{stat.change}</Badge>
                </div>
                <p className="text-gray-600 text-sm mb-1">{stat.name}</p>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <Card className="lg:col-span-2">
          <CardContent className="p-6">
            <h2 className="text-xl font-bold mb-6">Recent Bookings</h2>
            <div className="space-y-4">
              {recentBookings.map((booking) => (
                <div
                  key={booking.id}
                  className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50"
                >
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                      <Users className="h-5 w-5 text-gray-600" />
                    </div>
                    <div>
                      <p className="font-medium">{booking.customerName}</p>
                      <div className="flex items-center text-sm text-gray-600 space-x-3">
                        <span className="flex items-center">
                          <Users className="h-3 w-3 mr-1" />
                          {booking.guests}
                        </span>
                        <span className="flex items-center">
                          <Clock className="h-3 w-3 mr-1" />
                          {booking.time}
                        </span>
                        <span>{booking.date}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Badge
                      className={
                        booking.status === 'confirmed'
                          ? 'bg-green-100 text-green-800'
                          : booking.status === 'pending'
                          ? 'bg-yellow-100 text-yellow-800'
                          : 'bg-red-100 text-red-800'
                      }
                    >
                      {booking.status === 'confirmed' && <CheckCircle2 className="h-3 w-3 mr-1" />}
                      {booking.status === 'cancelled' && <XCircle className="h-3 w-3 mr-1" />}
                      {booking.status}
                    </Badge>
                    <span className="text-sm text-gray-500">{booking.id}</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card>
            <CardContent className="p-6">
              <h2 className="text-xl font-bold mb-6">Upcoming Events</h2>
              <div className="space-y-4">
                {upcomingEvents.map((event, idx) => (
                  <div key={idx} className="p-4 bg-orange-50 rounded-lg">
                    <p className="font-medium mb-1">{event.title}</p>
                    <p className="text-sm text-gray-600 mb-2">{event.date}</p>
                    <div className="flex items-center text-sm">
                      <Users className="h-4 w-4 text-orange-600 mr-1" />
                      <span className="text-orange-600 font-medium">{event.bookings} bookings</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <h2 className="text-xl font-bold mb-4">Quick Actions</h2>
              <div className="space-y-2">
                <button className="w-full text-left px-4 py-3 border rounded-lg hover:bg-gray-50 transition-colors">
                  <p className="font-medium">Add Manual Booking</p>
                  <p className="text-xs text-gray-600">Create a walk-in reservation</p>
                </button>
                <button className="w-full text-left px-4 py-3 border rounded-lg hover:bg-gray-50 transition-colors">
                  <p className="font-medium">Update Availability</p>
                  <p className="text-xs text-gray-600">Manage time slots</p>
                </button>
                <button className="w-full text-left px-4 py-3 border rounded-lg hover:bg-gray-50 transition-colors">
                  <p className="font-medium">View Reports</p>
                  <p className="text-xs text-gray-600">Access detailed analytics</p>
                </button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <Card>
        <CardContent className="p-6">
          <h2 className="text-xl font-bold mb-6">Booking Trends</h2>
          <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
            <p className="text-gray-500">Chart visualization would go here</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
