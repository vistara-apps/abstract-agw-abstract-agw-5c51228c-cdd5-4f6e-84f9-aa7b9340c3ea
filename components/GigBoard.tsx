'use client';

import { useState } from 'react';
import { GigCard } from './GigCard';
import { PostGigModal } from './PostGigModal';
import { PlusIcon } from '@heroicons/react/24/outline';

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

const MOCK_GIGS: Gig[] = [
  {
    id: '1',
    title: 'Frontend Developer Needed',
    description: 'Looking for a React developer to help build a landing page for a startup. 2-3 days of work.',
    posterName: 'Alice Johnson',
    posterAddress: '0x1234...5678',
    skillsRequired: ['React', 'TypeScript', 'Tailwind CSS'],
    compensation: 500,
    location: 'Downtown Creative Hub',
    status: 'open',
    postedDate: '2024-01-15',
  },
  {
    id: '2',
    title: 'UI/UX Design Consultation',
    description: 'Need feedback on mobile app design. 1-hour consultation session.',
    posterName: 'Bob Smith',
    posterAddress: '0xabcd...efgh',
    skillsRequired: ['UI/UX Design', 'Figma', 'Mobile Design'],
    compensation: 100,
    location: 'Tech Valley Office',
    status: 'open',
    postedDate: '2024-01-16',
  },
  {
    id: '3',
    title: 'Smart Contract Audit',
    description: 'Looking for experienced Solidity developer to audit a DeFi protocol.',
    posterName: 'Carol Davis',
    posterAddress: '0x9876...5432',
    skillsRequired: ['Solidity', 'Security', 'DeFi'],
    compensation: 1500,
    location: 'Innovation Lab',
    status: 'inProgress',
    postedDate: '2024-01-14',
  },
];

export function GigBoard() {
  const [showPostModal, setShowPostModal] = useState(false);
  const [gigs] = useState<Gig[]>(MOCK_GIGS);

  return (
    <section id="gigs" className="py-16 bg-gray-800">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold text-white mb-2">Gig & Opportunity Board</h2>
            <p className="text-gray-400">Find local projects and collaborations</p>
          </div>
          <button
            onClick={() => setShowPostModal(true)}
            className="bg-green-500 text-white px-6 py-3 rounded-lg hover:bg-green-600 font-medium shadow-lg flex items-center space-x-2"
          >
            <PlusIcon className="h-5 w-5" />
            <span>Post a Gig</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {gigs.map((gig) => (
            <GigCard key={gig.id} gig={gig} />
          ))}
        </div>

        {showPostModal && (
          <PostGigModal onClose={() => setShowPostModal(false)} />
        )}
      </div>
    </section>
  );
}
