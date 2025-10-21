'use client';

import { useState } from 'react';
import { ProfileCard } from './ProfileCard';
import { MagnifyingGlassIcon } from '@heroicons/react/24/outline';

interface Professional {
  id: string;
  name: string;
  address: string;
  bio: string;
  skills: string[];
  currentSpace: string;
  lookingFor: string[];
}

const MOCK_PROFESSIONALS: Professional[] = [
  {
    id: '1',
    name: 'Alice Johnson',
    address: '0x1234...5678',
    bio: 'Full-stack developer specializing in Web3 and DeFi applications. Always looking to collaborate on innovative projects.',
    skills: ['React', 'Solidity', 'Node.js', 'TypeScript'],
    currentSpace: 'Downtown Creative Hub',
    lookingFor: ['Collaboration', 'Mentorship', 'Networking'],
  },
  {
    id: '2',
    name: 'Bob Smith',
    address: '0xabcd...efgh',
    bio: 'UI/UX designer with 5+ years experience. Passionate about creating beautiful, user-friendly interfaces.',
    skills: ['Figma', 'UI/UX Design', 'Prototyping', 'User Research'],
    currentSpace: 'Tech Valley Office',
    lookingFor: ['Freelance Work', 'Collaboration'],
  },
  {
    id: '3',
    name: 'Carol Davis',
    address: '0x9876...5432',
    bio: 'Smart contract security researcher and auditor. Helping make Web3 safer one audit at a time.',
    skills: ['Solidity', 'Security', 'Auditing', 'DeFi'],
    currentSpace: 'Innovation Lab',
    lookingFor: ['Consulting', 'Speaking Opportunities'],
  },
  {
    id: '4',
    name: 'David Lee',
    address: '0x5555...6666',
    bio: 'Product manager with blockchain expertise. Building the future of decentralized applications.',
    skills: ['Product Management', 'Blockchain', 'Strategy', 'Agile'],
    currentSpace: 'Downtown Creative Hub',
    lookingFor: ['Networking', 'Investment Opportunities'],
  },
];

export function NetworkDirectory() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredProfessionals = MOCK_PROFESSIONALS.filter(prof =>
    prof.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    prof.skills.some(s => s.toLowerCase().includes(searchTerm.toLowerCase())) ||
    prof.currentSpace.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <section id="network" className="py-16 bg-gray-900">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold text-white mb-2">Professional Directory</h2>
            <p className="text-gray-400">Connect with professionals in your workspace</p>
          </div>
          <div className="relative">
            <MagnifyingGlassIcon className="h-5 w-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search professionals..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-gray-800 text-white pl-10 pr-4 py-2 rounded-lg border border-gray-700 focus:outline-none focus:border-green-500"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProfessionals.map((professional) => (
            <ProfileCard key={professional.id} professional={professional} />
          ))}
        </div>

        {filteredProfessionals.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-400">No professionals found matching your search.</p>
          </div>
        )}
      </div>
    </section>
  );
}
