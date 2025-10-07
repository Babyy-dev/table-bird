'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Building2, Users, Calendar, DollarSign, TrendingUp, TrendingDown, CircleAlert as AlertCircle } from 'lucide-react';

const stats = [
  {
    name: 'Total Venues',
    value: '156',
    change: '+12',
    trend: 'up',
    icon: Building2,
    color: 'text-blue-600',
    bgColor: 'bg-blue-100',
  },
  {
    name: 'Active Users',
    value: '12,458',
    change: '+1,234',
    trend: 'up',
    icon: Users,
    color: 'text-green-600',
    bgColor: 'bg-green-100',
  },
  {
    name: 'Total Bookings',
    value: '8,942',
    change: '+892',
    trend: 'up',
    icon: Calendar,
    color: 'text-orange-600',
    bgColor: 'bg-orange-100',
  },
  {
    name: 'Platform Revenue',
    value: '$124,589',
    change: '+$12,458',
    trend: 'up',
    icon: DollarSign,
    color: 'text-purple-600',
    bgColor: 'bg-purple-100',
  },
];

const recentVenues = [
  {
    id: 1,
    name: 'The Golden Spoon',
    owner: 'John Smith',
    status: 'active',
    bookings: 234,
    revenue: '$12,458',
  },
  {
    id: 2,
    name: 'Ocean View Restaurant',
    owner: 'Sarah Johnson',
    status: 'active',
    bookings: 189,
    revenue: '$9,856',
  },
  {
    id: 3,
    name: 'Urban Kitchen',
    owner: 'Michael Brown',
    status: 'pending',
    bookings: 0,
    revenue: '$0',
  },
  {
    id: 4,
    name: 'Bella Italia',
    owner: 'Emily Davis',
    status: 'active',
    bookings: 278,
    revenue: '$15,234',
  },
];

const pendingReviews = [
  { id: 1, venue: 'The Golden Spoon', type: 'Approval Required', priority: 'high' },
  { id: 2, venue: 'Urban Kitchen', type: 'Document Verification', priority: 'high' },
  { id: 3, venue: 'Spice Route', type: 'Profile Update', priority: 'medium' },
];

export default function AdminDashboard() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Admin Dashboard</h1>
        <p className="text-gray-600">Monitor and manage the entire platform</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat) => {
          const Icon = stat.icon;
          const TrendIcon = stat.trend === 'up' ? TrendingUp : TrendingDown;
          return (
            <Card key={stat.name}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-12 h-12 rounded-lg ${stat.bgColor} flex items-center justify-center`}>
                    <Icon className={`h-6 w-6 ${stat.color}`} />
                  </div>
                  <TrendIcon
                    className={`h-5 w-5 ${
                      stat.trend === 'up' ? 'text-green-600' : 'text-red-600'
                    }`}
                  />
                </div>
                <p className="text-gray-600 text-sm mb-1">{stat.name}</p>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                <p className="text-sm text-gray-500 mt-1">{stat.change} this month</p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <Card className="lg:col-span-2">
          <CardContent className="p-6">
            <h2 className="text-xl font-bold mb-6">Recent Venues</h2>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-3 px-4 font-semibold text-sm text-gray-600">
                      Venue
                    </th>
                    <th className="text-left py-3 px-4 font-semibold text-sm text-gray-600">
                      Owner
                    </th>
                    <th className="text-left py-3 px-4 font-semibold text-sm text-gray-600">
                      Status
                    </th>
                    <th className="text-left py-3 px-4 font-semibold text-sm text-gray-600">
                      Bookings
                    </th>
                    <th className="text-left py-3 px-4 font-semibold text-sm text-gray-600">
                      Revenue
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {recentVenues.map((venue) => (
                    <tr key={venue.id} className="border-b hover:bg-gray-50">
                      <td className="py-3 px-4">
                        <p className="font-medium">{venue.name}</p>
                      </td>
                      <td className="py-3 px-4 text-gray-600">{venue.owner}</td>
                      <td className="py-3 px-4">
                        <Badge
                          className={
                            venue.status === 'active'
                              ? 'bg-green-100 text-green-800'
                              : 'bg-yellow-100 text-yellow-800'
                          }
                        >
                          {venue.status}
                        </Badge>
                      </td>
                      <td className="py-3 px-4 text-gray-600">{venue.bookings}</td>
                      <td className="py-3 px-4 font-medium">{venue.revenue}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold">Pending Reviews</h2>
                <Badge className="bg-red-100 text-red-800">{pendingReviews.length}</Badge>
              </div>
              <div className="space-y-4">
                {pendingReviews.map((item) => (
                  <div key={item.id} className="p-4 border rounded-lg hover:bg-gray-50">
                    <div className="flex items-start justify-between mb-2">
                      <p className="font-medium text-sm">{item.venue}</p>
                      <Badge
                        className={
                          item.priority === 'high'
                            ? 'bg-red-100 text-red-800'
                            : 'bg-yellow-100 text-yellow-800'
                        }
                      >
                        {item.priority}
                      </Badge>
                    </div>
                    <div className="flex items-center text-xs text-gray-600">
                      <AlertCircle className="h-3 w-3 mr-1" />
                      {item.type}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <h2 className="text-xl font-bold mb-4">System Health</h2>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Server Status</span>
                  <Badge className="bg-green-100 text-green-800">Operational</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">API Response</span>
                  <span className="text-sm font-medium">45ms</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Uptime</span>
                  <span className="text-sm font-medium">99.98%</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <Card>
        <CardContent className="p-6">
          <h2 className="text-xl font-bold mb-6">Platform Analytics</h2>
          <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
            <p className="text-gray-500">Chart visualization would go here</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
