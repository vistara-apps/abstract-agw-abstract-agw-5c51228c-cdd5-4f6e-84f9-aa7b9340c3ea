'use client';

import { useState } from 'react';
import { SpaceCard } from './SpaceCard';
import { BookingModal } from './BookingModal';
import { MagnifyingGlassIcon } from '@heroicons/react/24/outline';

interface Space {
  id: string;
  name: string;
  type: string;
  address: string;
  hourlyRate: number;
  dailyRate: number;
  amenities: string[];
  capacity: number;
  available: boolean;
}

const MOCK_SPACES: Space[] = [
  {
    id: '1',
    name: 'Downtown Creative Hub',
    type: 'Co-working Space',
    address: '123 Main St, Downtown',
    hourlyRate: 5,
    dailyRate: 35,
    amenities: ['Fast Wi-Fi', 'Coffee', 'Meeting Rooms', 'Quiet Zone'],
    capacity: 50,
    available: true,
  },
  {
    id: '2',
    name: 'Tech Valley Office',
    type: 'Shared Office',
    address: '456 Tech Blvd, Silicon Valley',
    hourlyRate: 8,
    dailyRate: 55,
    amenities: ['Ultra-Fast Wi-Fi', 'Standing Desks', 'Monitors', 'Parking'],
    capacity: 30,
    available: true,
  },
  {
    id: '3',
    name: 'Cozy Home Office',
    type: 'Home Office',
    address: '789 Residential Ave',
    hourlyRate: 3,
    dailyRate: 20,
    amenities: ['Wi-Fi', 'Coffee', 'Quiet Environment'],
    capacity: 5,
    available: true,
  },
  {
    id: '4',
    name: 'Innovation Lab',
    type: 'Co-working Space',
    address: '321 Innovation Dr',
    hourlyRate: 10,
    dailyRate: 70,
    amenities: ['Gigabit Wi-Fi', '3D Printer', 'Workshop', 'Event Space'],
    capacity: 40,
    available: false,
  },
];

export function SpaceGrid() {
  const [selectedSpace, setSelectedSpace] = useState<Space | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredSpaces = MOCK_SPACES.filter(space =>
    space.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    space.address.toLowerCase().includes(searchTerm.toLowerCase()) ||
    space.amenities.some(a => a.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <section id="spaces" className="py-16 bg-gray-900">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-bold text-white">Available Spaces</h2>
          <div className="relative">
            <MagnifyingGlassIcon className="h-5 w-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search spaces..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-gray-800 text-white pl-10 pr-4 py-2 rounded-lg border border-gray-700 focus:outline-none focus:border-green-500"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSpaces.map((space) => (
            <SpaceCard
              key={space.id}
              space={space}
              onBook={() => setSelectedSpace(space)}
            />
          ))}
        </div>

        {filteredSpaces.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-400">No spaces found matching your search.</p>
          </div>
        )}

        {selectedSpace && (
          <BookingModal
            space={selectedSpace}
            onClose={() => setSelectedSpace(null)}
          />
        )}
      </div>
    </section>
  );
}
