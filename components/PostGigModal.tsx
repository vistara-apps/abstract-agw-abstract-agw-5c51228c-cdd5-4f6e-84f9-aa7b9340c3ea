'use client';

import { useState } from 'react';
import { useAccount, useWriteContract, useWaitForTransactionReceipt } from 'wagmi';
import { XMarkIcon } from '@heroicons/react/24/outline';

interface PostGigModalProps {
  onClose: () => void;
}

const GIG_CONTRACT_ADDRESS = '0x0000000000000000000000000000000000000000' as const;

const GIG_ABI = [
  {
    name: 'createGig',
    type: 'function',
    stateMutability: 'nonpayable',
    inputs: [
      { name: 'title', type: 'string' },
      { name: 'description', type: 'string' },
      { name: 'compensation', type: 'uint256' },
      { name: 'location', type: 'string' },
    ],
    outputs: [],
  },
] as const;

export function PostGigModal({ onClose }: PostGigModalProps) {
  const { address } = useAccount();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [compensation, setCompensation] = useState('');
  const [location, setLocation] = useState('');
  const [skills, setSkills] = useState('');

  const { writeContract, data: hash, isPending } = useWriteContract();
  const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({
    hash,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!address) return;

    try {
      writeContract({
        address: GIG_CONTRACT_ADDRESS,
        abi: GIG_ABI,
        functionName: 'createGig',
        args: [title, description, BigInt(compensation), location],
      });
    } catch (error) {
      console.error('Post gig error:', error);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
      <div className="bg-gray-800 rounded-lg max-w-2xl w-full max-h-screen overflow-y-auto">
        <div className="p-6 border-b border-gray-700 flex items-center justify-between">
          <h3 className="text-2xl font-bold text-white">Post a Gig</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-white">
            <XMarkIcon className="h-6 w-6" />
          </button>
        </div>

        <div className="p-6">
          {isSuccess ? (
            <div className="text-center py-8">
              <div className="bg-green-500 rounded-full h-16 w-16 flex items-center justify-center mx-auto mb-4">
                <svg className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h4 className="text-xl font-semibold text-white mb-2">Gig Posted!</h4>
              <p className="text-gray-300 mb-4">Your opportunity is now live on the board.</p>
              {hash && (
                <a
                  href={`https://explorer.testnet.abs.xyz/tx/${hash}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-500 hover:text-blue-400 text-sm"
                >
                  View on Abstract Explorer →
                </a>
              )}
              <button
                onClick={onClose}
                className="mt-6 bg-green-500 text-white px-6 py-2 rounded-lg hover:bg-green-600"
              >
                Close
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Gig Title
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                  placeholder="e.g., Frontend Developer Needed"
                  className="w-full bg-gray-900 text-white px-4 py-2 rounded-lg border border-gray-700 focus:outline-none focus:border-green-500"
                />
              </div>

              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Description
                </label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  required
                  rows={4}
                  placeholder="Describe the project, requirements, and timeline..."
                  className="w-full bg-gray-900 text-white px-4 py-2 rounded-lg border border-gray-700 focus:outline-none focus:border-green-500"
                />
              </div>

              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Skills Required (comma-separated)
                </label>
                <input
                  type="text"
                  value={skills}
                  onChange={(e) => setSkills(e.target.value)}
                  placeholder="e.g., React, TypeScript, Tailwind CSS"
                  className="w-full bg-gray-900 text-white px-4 py-2 rounded-lg border border-gray-700 focus:outline-none focus:border-green-500"
                />
              </div>

              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Compensation ($)
                </label>
                <input
                  type="number"
                  value={compensation}
                  onChange={(e) => setCompensation(e.target.value)}
                  required
                  min="0"
                  placeholder="500"
                  className="w-full bg-gray-900 text-white px-4 py-2 rounded-lg border border-gray-700 focus:outline-none focus:border-green-500"
                />
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Location
                </label>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  required
                  placeholder="e.g., Downtown Creative Hub"
                  className="w-full bg-gray-900 text-white px-4 py-2 rounded-lg border border-gray-700 focus:outline-none focus:border-green-500"
                />
              </div>

              <button
                type="submit"
                disabled={isPending || isConfirming}
                className={`w-full py-3 rounded-lg font-medium ${
                  isPending || isConfirming
                    ? 'bg-gray-700 text-gray-500 cursor-not-allowed'
                    : 'bg-green-500 text-white hover:bg-green-600'
                }`}
              >
                {isPending || isConfirming ? 'Posting...' : 'Post Gig'}
              </button>

              <p className="text-xs text-gray-400 mt-4 text-center">
                Small micro-fee applies for posting opportunities
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
