'use client';

import { MapPinIcon, WifiIcon, UserGroupIcon } from '@heroicons/react/24/outline';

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

interface SpaceCardProps {
  space: Space;
  onBook: () => void;
}

export function SpaceCard({ space, onBook }: SpaceCardProps) {
  return (
    <div className="bg-gray-800 rounded-lg border border-gray-700 overflow-hidden hover:shadow-xl transition-shadow">
      <div className="h-48 bg-gray-700 flex items-center justify-center">
        <WifiIcon className="h-16 w-16 text-gray-500" />
      </div>

      <div className="p-6">
        <div className="flex items-start justify-between mb-2">
          <h3 className="text-xl font-semibold text-white">{space.name}</h3>
          {space.available ? (
            <span className="bg-green-500 text-white text-xs px-2 py-1 rounded">Available</span>
          ) : (
            <span className="bg-red-500 text-white text-xs px-2 py-1 rounded">Booked</span>
          )}
        </div>

        <p className="text-sm text-gray-400 mb-4">{space.type}</p>

        <div className="flex items-center text-gray-300 mb-4">
          <MapPinIcon className="h-4 w-4 mr-2" />
          <span className="text-sm">{space.address}</span>
        </div>

        <div className="flex items-center text-gray-300 mb-4">
          <UserGroupIcon className="h-4 w-4 mr-2" />
          <span className="text-sm">Capacity: {space.capacity} people</span>
        </div>

        <div className="mb-4">
          <div className="flex flex-wrap gap-2">
            {space.amenities.slice(0, 3).map((amenity, index) => (
              <span
                key={index}
                className="bg-gray-700 text-gray-300 text-xs px-2 py-1 rounded"
              >
                {amenity}
              </span>
            ))}
            {space.amenities.length > 3 && (
              <span className="text-gray-400 text-xs px-2 py-1">
                +{space.amenities.length - 3} more
              </span>
            )}
          </div>
        </div>

        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-sm text-gray-400">Hourly</p>
            <p className="text-lg font-semibold text-white">${space.hourlyRate}</p>
          </div>
          <div>
            <p className="text-sm text-gray-400">Daily</p>
            <p className="text-lg font-semibold text-white">${space.dailyRate}</p>
          </div>
        </div>

        <button
          onClick={onBook}
          disabled={!space.available}
          className={`w-full py-2 rounded-lg font-medium ${
            space.available
              ? 'bg-green-500 text-white hover:bg-green-600'
              : 'bg-gray-700 text-gray-500 cursor-not-allowed'
          }`}
        >
          {space.available ? 'Book Now' : 'Unavailable'}
        </button>
      </div>
    </div>
  );
}
