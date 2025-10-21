'use client';

import { MapPinIcon, CurrencyDollarIcon, CalendarIcon } from '@heroicons/react/24/outline';

interface Gig {
  id: string;
  title: string;
  description: string;
  posterName: string;
  posterAddress: string;
  skillsRequired: string[];
  compensation: number;
  location: string;
  status: 'open' | 'closed' | 'inProgress';
  postedDate: string;
}

interface GigCardProps {
  gig: Gig;
}

export function GigCard({ gig }: GigCardProps) {
  const statusColors = {
    open: 'bg-green-500',
    closed: 'bg-red-500',
    inProgress: 'bg-blue-500',
  };

  const statusLabels = {
    open: 'Open',
    closed: 'Closed',
    inProgress: 'In Progress',
  };

  return (
    <div className="bg-gray-900 rounded-lg border border-gray-700 p-6 hover:shadow-xl transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <h3 className="text-xl font-semibold text-white">{gig.title}</h3>
        <span className={`${statusColors[gig.status]} text-white text-xs px-2 py-1 rounded`}>
          {statusLabels[gig.status]}
        </span>
      </div>

      <p className="text-gray-300 text-sm mb-4 line-clamp-3">{gig.description}</p>

      <div className="mb-4">
        <p className="text-sm text-gray-400 mb-1">Posted by</p>
        <div className="flex items-center space-x-2">
          <div className="h-8 w-8 bg-gray-700 rounded-full flex items-center justify-center">
            <span className="text-white text-sm">{gig.posterName[0]}</span>
          </div>
          <div>
            <p className="text-white text-sm font-medium">{gig.posterName}</p>
            <p className="text-gray-400 text-xs">{gig.posterAddress}</p>
          </div>
        </div>
      </div>

      <div className="mb-4">
        <p className="text-sm text-gray-400 mb-2">Skills Required</p>
        <div className="flex flex-wrap gap-2">
          {gig.skillsRequired.map((skill, index) => (
            <span
              key={index}
              className="bg-gray-800 text-gray-300 text-xs px-2 py-1 rounded border border-gray-700"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center text-gray-300">
          <CurrencyDollarIcon className="h-4 w-4 mr-1" />
          <span className="text-sm font-semibold">${gig.compensation}</span>
        </div>
        <div className="flex items-center text-gray-400 text-xs">
          <CalendarIcon className="h-4 w-4 mr-1" />
          <span>{new Date(gig.postedDate).toLocaleDateString()}</span>
        </div>
      </div>

      <div className="flex items-center text-gray-400 text-sm mb-4">
        <MapPinIcon className="h-4 w-4 mr-1" />
        <span>{gig.location}</span>
      </div>

      <button
        disabled={gig.status !== 'open'}
        className={`w-full py-2 rounded-lg font-medium ${
          gig.status === 'open'
            ? 'bg-green-500 text-white hover:bg-green-600'
            : 'bg-gray-700 text-gray-500 cursor-not-allowed'
        }`}
      >
        {gig.status === 'open' ? 'Apply Now' : 'Not Available'}
      </button>
    </div>
  );
}
